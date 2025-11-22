// Google Analytics helper functions

// Track custom events
export const trackEvent = (eventName, eventParams = {}) => {
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', eventName, eventParams);
    }
};

// Track page views
export const trackPageView = (url) => {
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
            page_path: url,
        });
    }
};

// Chat-specific tracking events
export const trackChatOpened = () => {
    trackEvent('chat_opened', {
        event_category: 'engagement',
        event_label: 'Chat Widget',
    });
};

export const trackChatClosed = (duration) => {
    trackEvent('chat_closed', {
        event_category: 'engagement',
        event_label: 'Chat Widget',
        value: duration, // in seconds
    });
};

export const trackMessageSent = (messageCount) => {
    trackEvent('chat_message_sent', {
        event_category: 'engagement',
        event_label: 'Chat Widget',
        value: messageCount,
    });
};
