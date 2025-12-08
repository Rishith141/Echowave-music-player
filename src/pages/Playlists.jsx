import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PlaylistCard from '../components/PlaylistCard';

const Playlists = () => {
    const [playlists, setPlaylists] = useState([]);
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);



    useEffect(() => {
        const fetchData = async () => {
            try {
                const playlistsRes = await axios.get("http://localhost:5000/playlists");
                const songsRes = await axios.get("http://localhost:5000/songs");

                const allPlaylists = playlistsRes.data;
                const allSongs = songsRes.data;

                setSongs(allSongs);

                // Map songIds to actual song objects - use actual songIds from database
                const playlistsWithSongs = allPlaylists.map(pl => {
                    // All playlists get their actual songs from songIds
                    const playlistSongs = (pl.songIds || []).map(id => allSongs.find(s => s.id === id || s.id === String(id))).filter(Boolean);

                    return {
                        ...pl,
                        songs: playlistSongs
                    };
                });

                setPlaylists(playlistsWithSongs);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <>
            <div className="max-w-7xl mx-auto px-6 py-8">
                <h1 className="text-3xl font-bold mb-8 text-gold">Your Playlists</h1>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {playlists.map(playlist => (
                            <PlaylistCard
                                key={playlist.id}
                                playlist={playlist}
                                songs={playlist.songs}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default Playlists;
