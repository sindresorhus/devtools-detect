/*!
devtools-detect
https://github.com/sindresorhus/devtools-detect
By Sindre Sorhus
MIT License
*/

const devtools = {
	isOpen: false,
	orientation: undefined,
};

const threshold = 170;

const desktopPlatformPattern = /^(?:Mac|Win|Linux x86_64|Linux i686)/;
const mobileUserAgentPattern = /Mobi|Android|iPhone|iPad|iPod/;

const emitEvent = (isOpen, orientation) => {
	globalThis.dispatchEvent(new globalThis.CustomEvent('devtoolschange', {
		detail: {
			isOpen,
			orientation,
		},
	}));
};

const isMobileUserAgentOnDesktopPlatform = () => globalThis.navigator !== undefined && mobileUserAgentPattern.test(globalThis.navigator.userAgent) && desktopPlatformPattern.test(globalThis.navigator.platform);

const main = ({emitEvents = true} = {}) => {
	const widthThreshold = globalThis.outerWidth - globalThis.innerWidth > threshold;
	const heightThreshold = globalThis.outerHeight - globalThis.innerHeight > threshold;
	const responsiveDesignMode = !widthThreshold && !heightThreshold && isMobileUserAgentOnDesktopPlatform();
	const orientation = widthThreshold ? 'vertical' : (heightThreshold ? 'horizontal' : undefined);

	if (
		!(heightThreshold && widthThreshold)
		&& ((globalThis.Firebug && globalThis.Firebug.chrome && globalThis.Firebug.chrome.isInitialized) || widthThreshold || heightThreshold || responsiveDesignMode)
	) {
		if ((!devtools.isOpen || devtools.orientation !== orientation) && emitEvents) {
			emitEvent(true, orientation);
		}

		devtools.isOpen = true;
		devtools.orientation = orientation;
	} else {
		if (devtools.isOpen && emitEvents) {
			emitEvent(false, undefined);
		}

		devtools.isOpen = false;
		devtools.orientation = undefined;
	}
};

main({emitEvents: false});
setInterval(main, 500);

export default devtools;
