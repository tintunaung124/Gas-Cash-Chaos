// A mouse click sound on every page: a tick on press, a softer one on release.
// The press comes before the page changes, so links can be heard too.
(function () {
    const audio = new AudioContext();
    const seconds = 0.03;

    const noise = audio.createBuffer(1, audio.sampleRate * seconds, audio.sampleRate);
    const samples = noise.getChannelData(0);

    for (let i = 0; i < samples.length; i++) {
        const fade = Math.exp(-i / audio.sampleRate / 0.004);
        samples[i] = (Math.random() * 2 - 1) * fade;
    }

    function tick(pitch, volume) {
        const sound = new AudioBufferSourceNode(audio, { buffer: noise });
        const tone = new BiquadFilterNode(audio, { type: "bandpass", frequency: pitch, Q: 1.5 });
        const level = new GainNode(audio, { gain: volume });

        // Browsers keep sound off until the player's first click.
        audio.resume();

        sound.connect(tone).connect(level).connect(audio.destination);
        sound.start();
    }

    document.addEventListener("pointerdown", function (event) {
        if (event.button === 0) tick(2600, 0.7);
    });

    document.addEventListener("pointerup", function (event) {
        if (event.button === 0) tick(3400, 0.35);
    });
})();
