import { useState } from 'react';
import { navLinks } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-orange-300 backdrop-blur-md border-b-2 border-orange-400 shadow-sm">
            <div className="container mx-auto flex items-center justify-between h-16 px-4">
                {/* Left Logo Section */}
                <a href="#home" className="flex items-center gap-2">
                    <img src="/logo.png" alt="MGUG Logo" className="h-12 w-12" />
                    <span className="font-bold text-lg hidden sm:block text-orange-600">
                        Indian Knowledge Systems Division
                    </span>
                    <img src="/ikslogo.png" alt="IKS Logo" className="h-12 w-12" />
                    <img src="/MOE.svg" alt="MOE Logo" className="h-30 w-30 pl-2" />
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-md font-medium text-gray-700 hover:text-orange-500 hover:underline transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Mobile Navigation */}
                <div className="md:hidden">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="border-2 border-orange-400 text-orange-600 hover:bg-orange-100 hover:border-orange-500"
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>

                        {/* Mobile Menu Content */}
                        <SheetContent
                            side="right"
                            className="bg-orange-200 border-l-2 border-orange-400 text-black"
                        >
                            <nav className="flex flex-col gap-3 pt-10">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="
                      text-lg font-semibold text-black
                      px-4 py-3 rounded-xl
                      border border-transparent
                      hover:bg-orange-300/60
                      hover:text-orange-900
                      hover:border-orange-400
                      transition-all duration-300
                      active:scale-[0.98]
                    "
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
};
