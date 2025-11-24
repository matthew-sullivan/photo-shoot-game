import soundFile from '../assets/sounds/capture.mp3';
export const playShutterSound = () => {
    const shutter = new Audio(soundFile);
    shutter.play();
}