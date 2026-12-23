<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

/**
 * .dockerignore drops every composer "vendor" folder. A folder of that name
 * under public/ holds files the pages read, so each one must be let back in;
 * a missing one only shows up as a 500 on the deployed site.
 */
class DockerContextTest extends TestCase
{
    public function test_public_vendor_folders_reach_the_image(): void
    {
        $root = dirname(__DIR__, 3);
        $rules = file("{$root}/.dockerignore", FILE_IGNORE_NEW_LINES);
        $public = "{$root}/playground/public";

        // The built SPA flavors are git-ignored and made inside the image.
        $folders = array_filter(
            [...glob("{$public}/vendor", GLOB_ONLYDIR), ...glob("{$public}/*/vendor", GLOB_ONLYDIR)],
            fn (string $dir) => ! in_array(basename(dirname($dir)), ['build', 'react', 'vue', 'svelte', 'inertia'], true),
        );

        $this->assertNotEmpty($folders);
        foreach ($folders as $dir) {
            $this->assertContains('!'.substr($dir, strlen($root) + 1), $rules);
        }
    }
}
