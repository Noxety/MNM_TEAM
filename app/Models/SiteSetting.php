<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

/**
 * @property int $id
 * @property string $key
 * @property array<string, mixed>|null $value
 */
#[Fillable(['key', 'value'])]
class SiteSetting extends Model
{
    public const CONTENT_KEY = 'site';

    public const CACHE_KEY = 'blameverse.site-content';

    /**
     * Return the public site content merged with the code-level defaults.
     *
     * @return array<string, mixed>
     */
    public static function content(): array
    {
        $defaults = config('blameverse.content', []);

        /** @var array<string, mixed>|null $stored */
        $stored = Cache::rememberForever(self::CACHE_KEY, function (): ?array {
            return self::query()->where('key', self::CONTENT_KEY)->first()?->value;
        });

        return self::mergeContent($defaults, $stored ?? []);
    }

    /**
     * Persist editable content and invalidate the shared cache.
     *
     * @param  array<string, mixed>  $content
     */
    public static function putContent(array $content): void
    {
        self::query()->updateOrCreate(
            ['key' => self::CONTENT_KEY],
            ['value' => $content],
        );

        Cache::forget(self::CACHE_KEY);
    }

    /**
     * Merge associative keys while treating lists as complete replacements.
     *
     * @param  array<string, mixed>  $defaults
     * @param  array<string, mixed>  $stored
     * @return array<string, mixed>
     */
    private static function mergeContent(array $defaults, array $stored): array
    {
        foreach ($stored as $key => $value) {
            if (
                is_array($value)
                && isset($defaults[$key])
                && is_array($defaults[$key])
                && ! array_is_list($value)
                && ! array_is_list($defaults[$key])
            ) {
                $defaults[$key] = self::mergeContent($defaults[$key], $value);

                continue;
            }

            $defaults[$key] = $value;
        }

        return $defaults;
    }

    protected function casts(): array
    {
        return [
            'value' => 'array',
        ];
    }
}
