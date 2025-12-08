const pingBtn = document.getElementById('ping-btn');
const pongBtn = document.getElementById('pong-btn');
const invokeBtn = document.getElementById('invoke-btn');

window.electronAPI.ping((data) => {
    console.log('Received ping from Main: ', data);
    console.log('data.message', data.message);
});

pongBtn.addEventListener('click', () => {
    window.electronAPI.pong({
        text: "Pong from Renderer! 🏓",
        timestamp: new Date().toISOString(),
    })
});

invokeBtn.addEventListener('click', async () => {
    console.log('Invoking Main');
    try {
        const result = await window.electronAPI.doSomething(
            {
                action: 'test-action',
                value: 7,
                timestamp: new Date().toISOString(),
            }
        );
        console.log('Main responded with:', result);
    } catch (err) {
        console.log('err', err);
    }
});

window.electronAPI.onPongReceived((data) => {console.log('Received pong confirmation from Main:', data)});