class SoundManager {
    private enabled: boolean = true;
    private audioContext: AudioContext | null = null;

    constructor() {
        if (typeof window !== 'undefined') {
            this.enabled = localStorage.getItem('soundEnabled') !== 'false';
        }
    }

    private getAudioContext(): AudioContext {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        return this.audioContext;
    }

    private playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
        if (!this.enabled) return;

        try {
            const ctx = this.getAudioContext();
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            oscillator.frequency.value = frequency;
            oscillator.type = type;

            gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

            oscillator.start(ctx.currentTime);
            oscillator.stop(ctx.currentTime + duration);
        } catch (error) {
            console.error('Error playing sound:', error);
        }
    }

    playDrop() {
        this.playTone(400, 0.1, 'sine');
    }

    playBubble() {
        this.playTone(300, 0.2, 'sine');
        setTimeout(() => this.playTone(350, 0.15, 'sine'), 100);
    }

    playSparkle() {
        this.playTone(800, 0.15, 'square');
        setTimeout(() => this.playTone(1000, 0.1, 'square'), 50);
        setTimeout(() => this.playTone(1200, 0.1, 'square'), 100);
    }

    toggle() {
        this.enabled = !this.enabled;
        if (typeof window !== 'undefined') {
            localStorage.setItem('soundEnabled', String(this.enabled));
        }
        return this.enabled;
    }

    isEnabled() {
        return this.enabled;
    }
}

export const soundManager = new SoundManager();
