<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Editable public site content
    |--------------------------------------------------------------------------
    |
    | These defaults are merged with the database-managed content record.
    | Everything a visitor can read as a joke or caption lives here so an
    | administrator can replace it without touching a React component.
    |
    */

    'content' => [
        'brand' => [
            'tagline' => 'We Code. You Blame.',
            'short_description' => 'A software collective building ambitious products and exceptionally well-documented alibis.',
            'footer_joke' => 'No bugs were harmed in the making of this website. Several were promoted to features.',
            'contact_email' => 'hello@blameverse.dev',
            'social_links' => [
                ['label' => 'GitHub', 'url' => 'https://github.com'],
                ['label' => 'LinkedIn', 'url' => 'https://www.linkedin.com'],
            ],
        ],
        'home' => [
            'eyebrow' => 'A software collective · operating under plausible deniability',
            'headline' => 'Meet the people behind the bugs.',
            'supporting_text' => 'We are a highly coordinated team of developers, designers, and professional problem explainers. We build software. The bugs build character.',
            'primary_cta_label' => 'Meet the team',
            'secondary_cta_label' => 'View our “work”',
            'hero_status' => 'All systems nominally operational',
            'stats' => [
                [
                    'value' => '99.9%',
                    'label' => 'Confidence in the demo',
                    'note' => 'Measured before opening DevTools',
                ],
                [
                    'value' => '404',
                    'label' => 'Responsibilities found',
                    'note' => 'Across 27 highly collaborative sprints',
                ],
                [
                    'value' => '∞',
                    'label' => 'Cups of coffee consumed',
                    'note' => 'Since the last “quick fix”',
                ],
                [
                    'value' => '1',
                    'label' => 'Machine where it works',
                    'note' => 'Guarded like production credentials',
                ],
            ],
            'featured_heading' => 'The usual suspects.',
            'featured_intro' => 'A small selection of the people responsible for our best work — and, legally speaking, not responsible for anything else.',
            'expertise_heading' => 'Our “expertise”.',
            'expertise_intro' => 'Four capabilities, zero false promises, one shared cloud account we should probably audit.',
            'expertise' => [
                [
                    'title' => 'Creative requirement interpretation',
                    'tag' => 'Product',
                    'description' => 'We read between the lines. Then we write new lines, rename the ticket, and ask if the original scope was really final.',
                ],
                [
                    'title' => 'Precision blame distribution',
                    'tag' => 'Engineering',
                    'description' => 'A traceable chain of custody for every regression. Complete with commit hashes, screenshots, and one surprising calendar invite.',
                ],
                [
                    'title' => 'Responsive-ish engineering',
                    'tag' => 'Frontend',
                    'description' => 'Pixel-perfect on the three screen sizes owned by the team. Graciously adaptive everywhere else.',
                ],
                [
                    'title' => 'Confident deployments',
                    'tag' => 'DevOps',
                    'description' => 'A rollback plan for the rollback plan. We ship with courage and keep the previous release warm.',
                ],
            ],
            'principles_heading' => 'Principles we mostly follow.',
            'principles_intro' => 'A shared operating system for shipping software, surviving standups, and assigning ownership after the fact.',
            'principles' => [
                [
                    'title' => 'Success has many authors.',
                    'description' => 'If it works, it was teamwork. If it breaks, check the latest commit.',
                ],
                [
                    'title' => 'Friday is a suggestion.',
                    'description' => 'Never deploy on Friday. Unless someone says it is safe, in which case, politely ask them to do it.',
                ],
                [
                    'title' => 'Write it down eventually.',
                    'description' => 'Documentation is a gift to a future teammate we have not met yet. They will know who to ask.',
                ],
                [
                    'title' => 'Every bug is a backstory.',
                    'description' => 'We do not have unexpected behavior. We have features with a dramatic origin story.',
                ],
            ],
            'cta_heading' => 'Bring us your next impossible deadline.',
            'cta_text' => 'We will absolutely deliver something. We can discuss what that something is after the kickoff call.',
            'cta_button_label' => 'Start a project',
            'marquee' => [
                'We Code. You Blame.',
                'Responsibility Not Found.',
                'Bugs Are Unexpected Features.',
                '404: Accountability Not Found.',
                "Building Tomorrow's Problems Today.",
            ],
        ],
        'team' => [
            'eyebrow' => 'The full roster · filter responsibly',
            'headline' => 'The usual suspects.',
            'intro' => 'Developers, designers, and people who were in the meeting where it was decided. Choose the person most likely to say “it works on my machine.”',
            'empty_state' => 'No suspects found. Try removing a filter — or check the latest commit.',
        ],
        'seo' => [
            'home_title' => 'BlameVerse — We Code. You Blame.',
            'home_description' => 'Meet BlameVerse: a highly coordinated software collective building ambitious products, unexpected features, and exceptionally well-documented alibis.',
            'team_title' => 'The Team — BlameVerse',
            'team_description' => 'Meet the developers, designers, and professional problem explainers of BlameVerse. Filter by level and department to find the perfect suspect.',
        ],
    ],
];
