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
const relativeThreshold = 0.1;

export const evaluateDevtools = ({
	outerWidth,
	innerWidth,
	outerHeight,
	innerHeight,
	firebug,
} = {}) => {
	const widthDifference = outerWidth - innerWidth;
	const heightDifference = outerHeight - innerHeight;

	const widthThreshold = widthDifference > Math.max(threshold, outerWidth * relativeThreshold);
	const heightThreshold = heightDifference > Math.max(threshold, outerHeight * relativeThreshold);

	const orientation = widthThreshold ? 'vertical' : 'horizontal';
	const isOpen = !(heightThreshold && widthThreshold) && (firebug || widthThreshold || heightThreshold);

	return {
		isOpen,
		orientation: isOpen ? orientation : undefined,
	};
};

const emitEvent = (isOpen, orientation) => {
	globalThis.dispatchEvent(new globalThis.CustomEvent('devtoolschange', {
		detail: {
			isOpen,
			orientation,
		},
	}));
};

const main = ({emitEvents = true} = {}) => {
	const result = evaluateDevtools({
		outerWidth: globalThis.outerWidth,
		innerWidth: globalThis.innerWidth,
		outerHeight: globalThis.outerHeight,
		innerHeight: globalThis.innerHeight,
		firebug: Boolean(globalThis.Firebug?.chrome?.isInitialized),
	});

	if (result.isOpen) {
		if ((!devtools.isOpen || devtools.orientation !== result.orientation) && emitEvents) {
			emitEvent(true, result.orientation);
		}

		devtools.isOpen = true;
		devtools.orientation = result.orientation;
	} else {
		if (devtools.isOpen && emitEvents) {
			emitEvent(false, undefined);
		}

		devtools.isOpen = false;
		devtools.orientation = undefined;
	}
};

// Auto-start only in real browser environments.
if (typeof window !== 'undefined' && window === globalThis) {
	main({emitEvents: false});
	setInterval(main, 500);
}

export default devtools;
