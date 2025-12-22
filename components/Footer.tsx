import Link from "next/link";

const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-black/20 backdrop-blur-md mt-auto">
            <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-8 md:flex-row md:py-6 px-4">
                <div className="flex flex-col items-center gap-4 md:flex-row md:gap-2">
                    <p className="text-center text-sm leading-loose text-white/60 md:text-left font-mono">
                        Built by{" "}
                        <Link
                            href="https://github.com/amaan-ur-raheman"
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium underline underline-offset-4 hover:text-white transition-colors"
                        >
                            Amaan
                        </Link>
                        . Source code on{" "}
                        <Link
                            href="https://github.com/amaan-ur-raheman/dev-event"
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium underline underline-offset-4 hover:text-white transition-colors"
                        >
                            GitHub
                        </Link>
                        .
                    </p>
                </div>
                <p className="text-white/40 text-xs font-mono">
                    © {new Date().getFullYear()} DevEvent
                </p>
            </div>
        </footer>
    );
};

export default Footer;
