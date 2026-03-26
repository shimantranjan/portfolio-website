export const Footer = () => {
    return (
        <footer className="py-8 bg-background border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-sm text-muted font-sans">
                    © {new Date().getFullYear()} Shimant Ranjan. All rights reserved.
                </div>
                <div className="text-sm text-foreground/80 font-mono flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    Built with obsession.
                </div>
            </div>
        </footer>
    );
};
