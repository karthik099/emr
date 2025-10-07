"use client";

import React from "react";

type LoaderProps = {
    message?: string;
};

export default function Loader({ message = "Loading..." }: LoaderProps) {
    return (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-white/60 dark:bg-black/60 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4 p-4">
                <svg
                    className="h-12 w-12 text-brand-500 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                </svg>

                <span className="text-theme-sm text-gray-700 dark:text-gray-200">{message}</span>
            </div>
        </div>
    );
}
