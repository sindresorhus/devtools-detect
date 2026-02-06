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

// Increased threshold to reduce false positives on high-resolution and vertical monitors
// Previous value of 170 caused false positives on 1920x1980 and similar resolutions
const threshold = 200;

const emitEvent = (isOpen, orientation) => {
	globalThis.dispatchEvent(new globalThis.CustomEvent('devtoolschange', {
		detail: {
			isOpen,
			orientation,
		},
	}));
};

const main = ({emitEvents = true} = {}) => {
	// Calculate the difference between outer and inner window dimensions
	const widthDifference = globalThis.outerWidth - globalThis.innerWidth;
	const heightDifference = globalThis.outerHeight - globalThis.innerHeight;
	
	// Check if the differences exceed the threshold
	// Added additional check: differences should be reasonable (< 600) to avoid false positives
	// on unusual monitor configurations like 1920x1980 vertical displays
	const widthThreshold = widthDifference > threshold && widthDifference < 600;
	const heightThreshold = heightDifference > threshold && heightDifference < 600;
	const orientation = widthThreshold ? 'vertical' : 'horizontal';

	if (
		!(heightThreshold && widthThreshold)
		&& ((globalThis.Firebug && globalThis.Firebug.chrome && globalThis.Firebug.chrome.isInitialized) || widthThreshold || heightThreshold)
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
