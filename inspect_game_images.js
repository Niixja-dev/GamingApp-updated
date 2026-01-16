
const RAWG_API_KEY = 'c691b064e6df4824ac386a504445bae7';
const GAME_ID = 3328; // The Witcher 3: Wild Hunt

const inspectGameImages = async () => {
    try {
        const response = await fetch(`https://api.rawg.io/api/games/${GAME_ID}?key=${RAWG_API_KEY}`);
        const data = await response.json();

        console.log('--- ROOT IMAGE FIELDS ---');
        console.log('background_image:', data.background_image);
        console.log('background_image_additional:', data.background_image_additional);

        // Check for other potential keys
        Object.keys(data).forEach(key => {
            if (key.includes('image') || key.includes('art') || key.includes('logo')) {
                console.log(`${key}:`, data[key]);
            }
        });

        console.log('\n--- REDDIT/WEBSITE info (might have logos) ---');
        console.log('reddit_logo:', data.reddit_logo);

    } catch (error) {
        console.error('Error:', error);
    }
};

inspectGameImages();
