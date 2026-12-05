
import React, { useEffect, useState } from 'react';
import axios from './axios';
import requests from './requests';
import './Banner.css';

function Banner() {

    const [movie, setMovie] = useState(null);

    useEffect(() => {

        async function fetchData() {
            try {
                const request = await axios.get(requests.fetchNetflixOriginals);

                const results = request.data.Search || [];

                if (results.length) {
                    const selected = results[
                        Math.floor(Math.random() * results.length)
                    ];

                    setMovie(selected);
                }

            } catch (error) {
                console.error("Unable to load banner:", error);
            }
        }

        fetchData();

    }, []);

    function truncate(str, n) {
        return str?.length > n
            ? str.substr(0, n - 1) + "..."
            : str;
    }

    return (
        <header
            className="banner"
            style={{
                backgroundSize: "cover",
                backgroundImage: movie?.Poster && movie.Poster !== "N/A"
                    ? `url("${movie.Poster}")`
                    : "linear-gradient(90deg, #111 0%, #333 100%)",
                backgroundPosition: "top center",
            }}
        >

            <div className="banner_contents">

                <h1 className="banner_title">
                    {movie?.Title || "Loading..."}
                </h1>

                <div className="banner_buttons">
                    <button className="banner_button">Play</button>
                    <button className="banner_button">My List</button>
                </div>

                <h1 className="banner_description">
                    {truncate(
                        movie ? `${movie.Title} (${movie.Year})` : "",
                        150
                    )}
                </h1>

            </div>

            <div className="banner--fadeBottom" />

        </header>
    );
}

export default Banner;
