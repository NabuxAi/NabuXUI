<?php

namespace App\Support;

/**
 * The cinema templates (packages/cinema): scroll-driven 3D film pages. The
 * package commits its own built site in public/, so the playground only has to
 * hand its files out under /cinema/.
 */
class Cinema
{
    private const FILE = '~^(?:[a-z]+(?:\.(?:en|fa|ar))?\.html|(?:cinema\.css|(?:cinema|film|render)\.js)|fonts/[a-z-]+\.woff2|posters/[a-z-]+\.webp)$~';

    private const TYPES = [
        'html' => 'text/html; charset=utf-8',
        'js' => 'text/javascript; charset=utf-8',
        'css' => 'text/css; charset=utf-8',
        'woff2' => 'font/woff2',
        'webp' => 'image/webp',
    ];

    /** The built site — the playground sits next to the package in the monorepo (and in the image). */
    public static function root(): string
    {
        return dirname(base_path()).'/packages/cinema/public';
    }

    /** The file behind a /cinema/ path, or null when the package does not ship it. */
    public static function file(string $path): ?string
    {
        if (preg_match(self::FILE, $path) !== 1) {
            return null;
        }
        $file = self::root().'/'.$path;

        return is_file($file) ? $file : null;
    }

    public static function type(string $path): string
    {
        return self::TYPES[pathinfo($path, PATHINFO_EXTENSION)] ?? 'application/octet-stream';
    }
}
