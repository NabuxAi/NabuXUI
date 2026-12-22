<?php

namespace Tests\Feature;

use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class CinemaTest extends TestCase
{
    public function test_the_gallery_opens_and_lists_the_six_templates(): void
    {
        $this->get('/cinema')->assertRedirect('/cinema/index.html');
        $page = $this->get('/cinema/index.html')->assertOk()->baseResponse->getFile()->getContent();

        foreach (['object', 'journey', 'night', 'subtitle', 'archive', 'machine'] as $film) {
            $this->assertStringContainsString("href=\"{$film}.fa.html\"", $page);
            foreach (['en', 'fa', 'ar'] as $lang) {
                $this->get("/cinema/{$film}.{$lang}.html")->assertOk()->assertHeader('Content-Type', 'text/html; charset=utf-8');
            }
        }
    }

    public function test_everything_a_film_page_asks_for_is_served(): void
    {
        $page = $this->get('/cinema/object.en.html')->assertOk()->baseResponse->getFile()->getContent();
        preg_match_all('~(?:src|srcset|href)="\./([^"#]+)"~', $page, $found);

        $this->assertNotEmpty($found[1]);
        foreach ($found[1] as $path) {
            $this->get("/cinema/{$path}")->assertOk();
        }
    }

    #[DataProvider('outside')]
    public function test_nothing_else_is_served(string $path): void
    {
        $this->get($path)->assertNotFound();
    }

    public static function outside(): array
    {
        return [
            'climbing out' => ['/cinema/../package.json'],
            'climbing out, encoded' => ['/cinema/posters/%2e%2e/%2e%2e/package.json'],
            'the source' => ['/cinema/src/film.js'],
            'a page that does not exist' => ['/cinema/nothing.en.html'],
        ];
    }
}
