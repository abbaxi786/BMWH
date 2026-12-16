
"use client";

import { useState, lazy, Suspense } from "react";

import {
    FaWhatsapp,
    FaYoutube,
    FaFacebookF,
    FaInstagram,
    FaShareAlt,
    FaComments,
    FaTimes,
} from "react-icons/fa";

// Lazy-load chatbot component
const ChatbotFrame = lazy(async () => ({ default: ChatbotFrames }));

export default function SocialMediaFab() {
    const [chatOpen, setChatOpen] = useState(false);

    return (
        <>
            {/* Chatbot Window */}
            {chatOpen && (
                <div className="
                    fixed bottom-24 right-4 sm:right-6
                    z-[100]
                    w-[calc(100vw-32px)] sm:w-[400px]
                    h-[min(650px,calc(100dvh-120px))]
                    bg-white rounded-2xl
                    shadow-2xl border border-gray-200
                    overflow-hidden flex flex-col
                ">
                    <div className="
                        flex items-center justify-between
                        px-4 py-3
                        bg-[#86000D] text-white
                    ">
                        <div className="flex items-center gap-2">
                            <FaComments className="text-xl" />
                            <div>
                                <h3 className="font-semibold text-sm">
                                    BMWH Assistant
                                </h3>
                                <p className="text-xs text-white/80">
                                    How can we help you?
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setChatOpen(false)}
                            className="btn btn-sm btn-circle btn-ghost text-white"
                            aria-label="Close chatbot"
                        >
                            <FaTimes />
                        </button>
                    </div>

                    <Suspense
                        fallback={
                            <div className="flex flex-1 items-center justify-center">
                                <span className="loading loading-spinner loading-lg text-[#86000D]" />
                            </div>
                        }
                    >
                        <ChatbotFrame />
                    </Suspense>
                </div>
            )}

            {/* Chatbot Button */}
            <button
                onClick={() => setChatOpen(!chatOpen)}
                className="
                    fixed bottom-6 right-6
                    z-[101]
                    btn btn-circle btn-lg
                    bg-[#86000D] hover:bg-[#65000A]
                    text-white border-none shadow-xl
                "
                aria-label="Open BMWH chatbot"
            >
                {chatOpen ? (
                    <FaTimes className="text-2xl" />
                ) : (
                    <FaComments className="text-2xl" />
                )}
            </button>

            {/* Social Media FAB */}
            <div className="
                fab fab-flower fixed bottom-24 right-6
                sm:bottom-6 sm:right-27 z-50
            ">
                <div
                    tabIndex={0}
                    role="button"
                    className="
                        relative btn btn-lg btn-circle
                        bg-[#86000D] text-white
                        border-none shadow-lg overflow-visible
                    "
                    aria-label="Social media links"
                >
                    <div className="absolute -inset-6 pointer-events-none">
                        <svg
                            viewBox="0 0 120 120"
                            className="h-full w-full animate-[spin_10s_linear_infinite]"
                        >
                            <defs>
                                <path
                                    id="socialCircle"
                                    d="M 60,60 m -48,0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
                                />
                            </defs>

                            <text
                                className="fill-[#86000D] font-bold uppercase"
                                style={{
                                    fontSize: "12px",
                                    letterSpacing: "2.2px",
                                }}
                            >
                                <textPath href="#socialCircle">
                                    Let's Socialize!
                                </textPath>
                            </text>
                        </svg>
                    </div>

                    <FaShareAlt className="relative z-10 text-xl" />
                </div>

                <button
                    className="fab-main-action btn btn-circle btn-lg bg-primary text-primary-content border-none shadow-lg"
                    aria-label="Open social media links"
                >
                    <FaShareAlt className="text-xl" />
                </button>

                <div className="tooltip tooltip-left" data-tip="WhatsApp">
                    <a
                        href="https://wa.me/923053444111"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-lg btn-circle bg-green-500 text-white border-none shadow-lg"
                    >
                        <FaWhatsapp className="text-xl" />
                    </a>
                </div>

                <div className="tooltip tooltip-left" data-tip="YouTube">
                    <a
                        href="https://www.youtube.com/@bmwhospital"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-lg btn-circle bg-red-600 text-white border-none shadow-lg"
                    >
                        <FaYoutube className="text-xl" />
                    </a>
                </div>

                <div className="tooltip tooltip-left" data-tip="Facebook">
                    <a
                        href="https://www.facebook.com/profile.php?id=61592074031243"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-lg btn-circle bg-blue-600 text-white border-none shadow-lg"
                    >
                        <FaFacebookF className="text-xl" />
                    </a>
                </div>

                <div className="tooltip tooltip-left" data-tip="Instagram">
                    <a
                        href="https://www.instagram.com/bashirmemorialbmt?igsh=MXhxamZsOHl6andpaA=="
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-lg btn-circle bg-pink-600 text-white border-none shadow-lg"
                    >
                        <FaInstagram className="text-xl" />
                    </a>
                </div>
            </div>
        </>
    );
}

function ChatbotFrames() {
    return (
        <iframe
            src="http://192.168.18.45:5173/"
            title="BMWH Hospital Chatbot"
            className="w-full flex-1 border-none"
            allow="clipboard-write"
            loading="lazy"
        />
    );
}