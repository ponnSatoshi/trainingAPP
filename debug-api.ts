async function main() {
    try {
        const res = await fetch('http://localhost:3000/api/logs');
        console.log('Status:', res.status);
        const text = await res.text();
        console.log('Body:', text);
    } catch (e) {
        console.error('Fetch failed:', e);
    }
}

main();
