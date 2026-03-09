/**
 * Groups music tracks by year and returns sorted titles
 * @param {Array} tracks - Array of track objects
 * @returns {Object} - Object with years as keys and sorted title arrays as values
 */
function getMusicTitlesByYear(tracks) {
    // Your implementation here
    if(!tracks || tracks.length === 0){
        return {};
    }

    const result = {}

    tracks.forEach(track => {const { title, year} = track;
    
        if(!result[year]){
            result[year] = [];
        }

        result[year].push(title);
    });

    Object.keys(result).forEach(year => {
        result[year].sort((a, b) => a.localeCompare(b));
    });

    return result;
}

/**
 * Filters tracks by criteria and adds decade information
 * @param {Array} tracks - Array of track objects
 * @param {Object} criteria - Filter criteria (minYear, maxYear, artist)
 * @returns {Array} - Filtered and transformed track objects
 */
function filterAndTransformTracks(tracks, criteria) {
    // Your implementation here
    if(!tracks || tracks.length === 0){
        return [];
    }
    const { minYear, maxYear, artist } = criteria || {};

    return tracks

    .filter(track => {if(!track || typeof track.year !== "number")
        return false;
        if(minYear !== undefined && track.year < minYear) return false;
        if(maxYear !== undefined && track.year > maxYear) return false;

        if(artist !== undefined){
            return track.artist.toLowerCase() === artist.toLowerCase();
        }
        return true;
    })

    .map(track => {const decadeStart = Math.floor(track.year / 10) * 10;
        return {
            title: track.title,
            artist: track.artist,
            year: track.year,
            decade: `${decadeStart}s`,
        };
    });

}

module.exports = {
    getMusicTitlesByYear,
    filterAndTransformTracks
};
