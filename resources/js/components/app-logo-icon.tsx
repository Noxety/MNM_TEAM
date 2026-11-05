import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M16 8.2a6 6 0 0 1 6 6v2.6a6 6 0 0 1-12 0v-2.6a6 6 0 0 1 6-6Z"
                fill="currentColor"
            />
            <path
                d="M10.2 15H4.8M21.8 15h5.4M10.4 20.4l-4.8 2.7M21.6 20.4l4.8 2.7M11 11.5 6.7 7.8M21 11.5l4.3-3.7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <circle cx="16" cy="14" r="1.6" fill="#c8ff3d" />
        </svg>
    );
}
