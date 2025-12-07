import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Music, Disc, Search, Heart, PlusSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

const Sidebar = ({ isOpen, toggle }) => {
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Search', path: '/search', icon: Search },
        { name: 'Your Library', path: '/playlists', icon: Disc },
        { name: 'All Songs', path: '/songs', icon: Music },
    ];

    return (
        <div className={cn(
            "h-full bg-dark-sidebar flex flex-col border-r border-red-900/40 pb-24 transition-all duration-300 flex-shrink-0 font-nav relative",
            isOpen ? "w-64" : "w-20"
        )}>
            {/* Horror shadow effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-900/5 to-transparent pointer-events-none" />
            {/* Header / Toggle */}
            <div className="p-6 flex items-center justify-between">
                {isOpen && (
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-red-800 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/60">
                            <Music className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold text-gray-200 tracking-wider">EchoWave</span>
                    </Link>
                )}
                <button
                    onClick={toggle}
                    className="p-1 rounded-full hover:bg-red-900/20 text-gray-200 hover:text-white transition-colors"
                >
                    {isOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5 mx-auto" />}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 space-y-2 mt-4">
                {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={cn(
                                "flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-red-900/20 group",
                                isActive ? "text-primary bg-red-900/30 font-semibold" : "text-gray-200 hover:text-white",
                                !isOpen && "justify-center px-2"
                            )}
                            title={!isOpen ? link.name : ""}
                        >
                            <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary" : "text-gray-200 group-hover:text-white")} />
                            {isOpen && <span>{link.name}</span>}
                        </Link>
                    );
                })}

                <div className={cn("pt-6 mt-6 border-t border-red-900/30", !isOpen && "hidden")}>
                    <Link to="/create-playlist" className="flex items-center gap-4 px-4 py-3 w-full text-gray-200 hover:text-white transition-colors group">
                        <div className="w-6 h-6 bg-red-900/30 rounded-sm flex items-center justify-center group-hover:bg-red-800/40">
                            <PlusSquare className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium">Create Playlist</span>
                    </Link>

                    <Link to="/liked-songs" className="flex items-center gap-4 px-4 py-3 w-full text-gray-200 hover:text-white transition-colors group">
                        <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-sm flex items-center justify-center opacity-70 group-hover:opacity-100">
                            <Heart className="w-3 h-3 text-white fill-white" />
                        </div>
                        <span className="text-sm font-medium">Liked Songs</span>
                    </Link>
                </div>
            </nav>

            {/* Footer/Legal */}
            {isOpen && (
                <div className="px-6 py-4 text-xs text-gray-400">
                    <p>&copy; 2025 EchoWave</p>
                </div>
            )}
        </div>
    );
};

export default Sidebar;
