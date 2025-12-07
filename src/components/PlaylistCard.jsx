import React from 'react';
import { Link } from 'react-router-dom';
import { Disc } from 'lucide-react';

const PlaylistCard = ({ playlist }) => {
    const songCount = playlist.songIds?.length ?? 0;

    return (
        <Link to={`/playlists/${playlist.id}`} className="group relative block">
            <div className="relative aspect-square rounded-2xl overflow-hidden glass-card mb-3 border border-accent/40 hover:border-primary/60 hover:shadow-[0_0_25px_rgba(45,212,191,0.35)] transition-all duration-300">
                {playlist.coverUrl ? (
                    <img
                        src={playlist.coverUrl}
                        alt={playlist.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/60 via-dark-elevated to-dark">
                        <Disc className="w-16 h-16 text-gray-500 group-hover:text-primary transition-colors" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-gray-300">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm">
                        {songCount} {songCount === 1 ? 'song' : 'songs'}
                    </span>
                </div>
            </div>

            <h3 className="font-semibold text-base text-white group-hover:text-primary transition-colors truncate">
                {playlist.name}
            </h3>
            {playlist.description && (
                <p className="text-xs text-gray-400 truncate mt-1">
                    {playlist.description}
                </p>
            )}
        </Link>
    );
};

export default PlaylistCard;
