<?php
return [
    '__group' => ['fa' => 'منابع واردشده', 'en' => 'Imported resources'],
    'marquee' => [
        'title' => ['fa' => 'نوار متحرک', 'en' => 'Marquee'],
        'oneLiner' => ['fa' => 'نسخه بومی همراه سورس MIT از Magic UI', 'en' => 'Native preview with MIT upstream React source from Magic UI, listed on 21st.dev.'],
        'icon' => 'sparkles', 'js' => false,
        'docs' => 'https://dev.21st.dev/@dillionverma/components/marquee',
        'code' => file_get_contents(public_path('design-lab/vendor/marquee.tsx')),
    ],
];
