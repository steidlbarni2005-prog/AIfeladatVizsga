document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('sub').addEventListener('click', () => {
        let hely = document.getElementById('form');
        let formData = new FormData(hely);
        try {
            formPost('/api/addCar', formData);
        } catch (error) {
            console.error('dsdde');
        }
    });
});

const formPost = async (url, form) => {
    try {
        const response = await fetch(url, {
            method: 'POST',
            body: form
        });
        if (!response.ok) {
            throw new Error(`GET hiba: ${response.status} ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        throw new Error(`Hiba történt: ${error.message}`);
    }
};
