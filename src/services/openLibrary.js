const API_BASE_URL = 'https://openlibrary.org/search.json';

export const searchBooks = async (query, type, page = 1) => {
    const params = new URLSearchParams({
        [type]: query,
        page: page.toString(),
        limit: '20', // Fetch 20 books per page
        fields: 'key,title,author_name,cover_i,first_publish_year',
    });

    const url = `${API_BASE_URL}?${params.toString()}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch books:', error);
        throw new Error('Could not connect to the book library. Please check your connection and try again.');
    }
};
