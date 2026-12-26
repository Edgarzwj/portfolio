import { useScene } from '../../context/SceneContext';
import { useLanguage } from '../../i18n/LanguageContext';

const messages = {
    corridorLoading: ['正在加载长廊…', 'Loading the corridor…'],
    roomLoading: ['正在进入房间…', 'Entering this room…'],
    corridorError: ['长廊加载失败。', 'The corridor could not load.'],
    roomError: ['房间加载失败，已回到长廊。', 'The room could not load. You are back in the corridor.'],
};

export default function SceneLoadNotice() {
    const { sceneLoadNotice, setSceneLoadNotice } = useScene();
    const { language } = useLanguage();
    if (!sceneLoadNotice) return null;

    const zh = language === 'zh';
    return (
        <div className="scene-load-notice" role="status">
            {messages[sceneLoadNotice][zh ? 0 : 1]}
            {(sceneLoadNotice === 'corridorError' || sceneLoadNotice === 'roomError') && (
                <button onClick={() => window.location.reload()}>{zh ? '重试' : 'Retry'}</button>
            )}
            {sceneLoadNotice === 'roomError' && (
                <button onClick={() => setSceneLoadNotice(null)}>{zh ? '关闭' : 'Dismiss'}</button>
            )}
        </div>
    );
}
