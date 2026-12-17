import React from 'react';
import {FormattedMessage} from 'react-intl';

import musicIconURL from './music/music.png';
import musicInsetIconURL from './music/music-small.svg';

import penIconURL from './pen/pen.png';
import penInsetIconURL from './pen/pen-small.svg';

import videoSensingIconURL from './videoSensing/video-sensing.png';
import videoSensingInsetIconURL from './videoSensing/video-sensing-small.svg';

import faceSensingIconURL from './faceSensing/face-sensing.svg';
import faceSensingInsetIconURL from './faceSensing/face-sensing-small.svg';

import text2speechIconURL from './text2speech/text2speech.png';
import text2speechInsetIconURL from './text2speech/text2speech-small.svg';

import translateIconURL from './translate/translate.png';
import translateInsetIconURL from './translate/translate-small.png';

import makeymakeyIconURL from './makeymakey/makeymakey.png';
import makeymakeyInsetIconURL from './makeymakey/makeymakey-small.svg';

import microbitIconURL from './microbit/microbit.png';
import microbitInsetIconURL from './microbit/microbit-small.svg';
import microbitConnectionIconURL from './microbit/microbit-illustration.svg';
import microbitConnectionSmallIconURL from './microbit/microbit-small.svg';

import ev3IconURL from './ev3/ev3.png';
import ev3InsetIconURL from './ev3/ev3-small.svg';
import ev3ConnectionIconURL from './ev3/ev3-hub-illustration.svg';
import ev3ConnectionSmallIconURL from './ev3/ev3-small.svg';

import wedo2IconURL from './wedo2/wedo.png'; // TODO: Rename file names to match variable/prop names?
import wedo2InsetIconURL from './wedo2/wedo-small.svg';
import wedo2ConnectionIconURL from './wedo2/wedo-illustration.svg';
import wedo2ConnectionSmallIconURL from './wedo2/wedo-small.svg';
import wedo2ConnectionTipIconURL from './wedo2/wedo-button-illustration.svg';

import boostIconURL from './boost/boost.png';
import boostInsetIconURL from './boost/boost-small.svg';
import boostConnectionIconURL from './boost/boost-illustration.svg';
import boostConnectionSmallIconURL from './boost/boost-small.svg';
import boostConnectionTipIconURL from './boost/boost-button-illustration.svg';

import gdxforIconURL from './gdxfor/gdxfor.png';
import gdxforInsetIconURL from './gdxfor/gdxfor-small.svg';
import gdxforConnectionIconURL from './gdxfor/gdxfor-illustration.svg';
import gdxforConnectionSmallIconURL from './gdxfor/gdxfor-small.svg';

// turbowarp & gallery icons
import twIcon from './tw/tw.svg';
import galleryIcon from './gallery/gallery.svg';
import customExtensionIcon from './custom/custom.svg';
import turbowarpIcon from './penguinmod/extensions/turbowarp_icon.svg';
import penguinmodLibraryExtensionIcon from './penguinmod/library.svg';
import sharkpoolGalleryIcon from './penguinmod/sharkpool-library.svg';

import ExtForgeIcon from './penguinmod/extforge.svg';

import filesExtensionIcon from './penguinmod/extensions/files.svg';
import jgTailgatingExtensionIcon from './penguinmod/extensions/tailgating.png';
import jgRuntimeExtensionIcon from './penguinmod/extensions/runtime.svg';
import jgPrismExtensionIcon from './penguinmod/extensions/prism.png';
import jgDebuggingIcon from './penguinmod/extensions/debugging.svg';

import jwProtoExtensionIcon from './penguinmod/extensions/proto.svg';
import jwUniteExtensionIcon from './penguinmod/extensions/Unite.png';

import jwStructsExtensionIcon from './penguinmod/extensions/ooplogo.png';

import jwArrayExtensionThumb from './penguinmod/extensions/jwArray.svg';
import jwTargetsExtensionThumb from './penguinmod/extensions/jwTargets.svg';
import jwNumExtensionThumb from './penguinmod/extensions/jwNum.svg';
import jwColorExtensionThumb from './penguinmod/extensions/jwColor.svg';
import jwVectorExtensionThumb from './penguinmod/extensions/jwVector.svg';
import jwLambdaExtensionThumb from './penguinmod/extensions/jwLambda.svg';
import jwScopeExtensionThumb from './penguinmod/extensions/jwScope.svg';
import jwXMLExtensionIcon from './penguinmod/extensions/jwXML.svg';
import jwPointerExtensionThumb from './penguinmod/extensions/jwPointer.svg';
import jwIntExtensionThumb from './penguinmod/extensions/jwInt.svg';

import iygPerlinNoiseExtensionIcon from './penguinmod/extensions/perlinnoisebanner.png';

// thank yo godslayerakp for makin pmCamera :good:
import pmCameraExtensionIcon from './penguinmod/extensions/pmcamera_thumbnail.png';

// cl waw
// import cloudlinkThumb from './penguinmod/extensions/cloudlinkThumb.png';
import cloudlinkIcon from './penguinmod/extensions/cloudlinkIcon.svg';

// thx jeremey
import canvasExtensionBanner from './penguinmod/extensions/CanvasExtensionMenu.png';
import canvasExtensionIcon from './penguinmod/extensions/CanvasSmall.png';

// griffpatch stuff that hopefully we can keep pls plsplspl !!S!
import griffpatchPhysicsThumb from './penguinmod/extensions/griffpatch_physics.png';
import griffpatchPhysicsIcon from './penguinmod/extensions/griffpatch_physicsIcon.svg';

import gp from './penguinmod/extensions/gamepad.svg';
import clippingblending from './penguinmod/extensions/clippingblending.svg';

import pointerlockThumb from './penguinmod/extensions/pointerlock.png';
import cursorThumb from './penguinmod/extensions/cursor.svg';

// LilyMakesThings 🙏
import lilyTempVariablesExtensionIcon from './penguinmod/orgtw/TempVariables2.svg';

// more icons so they arent just red when the extension color is not red
import gsaTempVariablesExtensionIcon from './penguinmod/extensions/tempvariables.svg';
import jgIframeExtensionIcon from './penguinmod/extensions/iframe.png';
import jgExtendedAudioExtensionIcon from './penguinmod/extensions/extendedaudio.png';
import jgScratchAuthExtensionIcon from './penguinmod/extensions/scratchauth2.svg';
import jgPermissionExtensionIcon from './penguinmod/extensions/permissions.png';
import jgCloneManagerExtensionIcon from './penguinmod/extensions/clonemanager.png';
import pmInlineBlocksExtensionIcon from './penguinmod/extensions/inlineblocks.png';
import jgPackagerApplicationsExtensionIcon from './penguinmod/extensions/packagedApplications.png';
import jgPackagerApplicationsInsetExtensionIcon from './penguinmod/extensions/packagedApplications_inset.png';
import spJSONExtensionIcon from './penguinmod/extensions/sp_json.svg';

// import jgTweeningExtensionIcon from './penguinmod/extensions/tween.png';
import jgsilvxrcatInterfacesExtensionIcon from './penguinmod/extensions/interfaces2.png';

// 3D MAN WTF
import jg3dExtensionIcon from './penguinmod/extensions/3d.png';
import jg3dInsetExtensionIcon from './penguinmod/extensions/3dicon.png';
import jg3dVrExtensionIcon from './penguinmod/extensions/3dVr.png';
import jg3dVrInsetExtensionIcon from './penguinmod/extensions/3dVr_Inset.png';
import fr3dPhysicsExtensionIcon from './penguinmod/extensions/3d_physics.png';
import fr3dPhysicsInsetExtensionIcon from './penguinmod/extensions/3d_physics_icon_sized.png';

// virtal realty
import jgVrExtensionIcon from './penguinmod/extensions/vr_extension.png';

import theshovelCustomStylesIcon from './penguinmod/orgtw/CustomStyles.svg';
import theshovelCanvasEffectsIcon from './penguinmod/extensions/canvas_effects.svg';
import theshovelLzCompressIcon from './penguinmod/orgtw/lz-compress2.svg';
import theshovelColorPickerIcon from './penguinmod/orgtw/ColorPicker.svg';

// sharkpool
import sharkpoolPrintingIcon from './penguinmod/extensions/printing.svg';
import sharkpoolTuneIcon from './penguinmod/extensions/tuneShark.svg';
import sharkpoolMBPIcon from './penguinmod/extensions/myBlocksPlus.svg';
import sharkpoolBCIcon from './penguinmod/extensions/BetterComments.svg';
import sharkpoolPEIcon from './penguinmod/extensions/particleEngine.svg';
import jgScriptsExtensionIcon from './penguinmod/extensions/scripts.svg';
import sharkpoolLooksExpandedIcon from './penguinmod/extensions/looksExpanded.svg';
import spTurboSkinsIcon from './penguinmod/extensions/turboSkins.svg';
import spFontManagerIcon from './penguinmod/extensions/fontManager.svg';
import spSoundWaveIcon from './penguinmod/extensions/soundWaves.svg';
import spTempVarsIcon from './penguinmod/extensions/sp_tempVars.svg';

// events
import jgStorageExtensionIcon from './penguinmod/extensions/storage.png';
import jgTimersExtensionIcon from './penguinmod/extensions/multipletimers.png';
import jgAdvancedTextExtensionIcon from './penguinmod/extensions/advancedtext.png';

import jgJavascriptExtensionIcon from './penguinmod/extensions/javascript.png';
import jgPathfindingExtensionIcon from './penguinmod/extensions/pathfinding.png';
import jgAnimationExtensionIcon from './penguinmod/extensions/animation.png';

// category expansions
import pmMotionExpansionExtensionIcon from './penguinmod/extensions/motion_expanded.png';
import pmEventsExpansionExtensionIcon from './penguinmod/extensions/events_expanded.png';
import pmControlsExpansionExtensionIcon from './penguinmod/extensions/controls_expanded.png';
import pmSensingExpansionExtensionIcon from './penguinmod/extensions/sensing_expanded.png';
import pmOperatorsExpansionExtensionIcon from './penguinmod/extensions/operators_expanded.png';

/*
    Deprecated Thumbnails, uncomment if useful again
import turboBuilderIcon from './penguinmod/turbobuilder.png';
import turboBuilderDevIcon from './penguinmod/turbobuilder-dev.png';

import silvxrcatOddMessagesExtensionIcon from './penguinmod/extensions/oddmessages.svg';
import gsaColorUtilExtensionIcon from './penguinmod/extensions/colorutil.png';
import jgJSONExtensionIcon from './penguinmod/extensions/json.png';
*/

// default icon if one is not made yet...
import defaultExtensionIcon from './penguinmod/extensions/placeholder.png';

import customExtensionIcon from './custom/custom.svg';
import customURLIcon from './custom/customURL.svg';

import {APP_NAME} from '../../brand';

let platform = "browsers";
if (window.cordova && window.cordova.platformId !== "browser") {
    platform = window.cordova.platformId;
} else if (navigator.userAgent.indexOf("Electron/") > 0) {
    platform = "electron";
}

const urlParams = new URLSearchParams(location.search);
const IsLocal = String(window.location.href).startsWith(`http://localhost:`);
const IsLiveTests = urlParams.has('livetest');
const IsSecret = urlParams.has('allpowerscombined');
const IsMysterious = urlParams.has('666');

const menuItems = [
    {
        name: 'Custom Extension',
        extensionId: 'custom_extension',
		iconURL: require('../extensions/custom/CustomEx.svg'),
	    insetIconURL: require('../extensions/custom/CustomSmall.svg'),
        description: 'Load custom extensions from URLs, files, or JavaScript source code.',
        tags: ['custom'],
        featured: true
        // Not marked as incompatible with Scratch so that clicking on it doesn't show a prompt
    },
	{
        // not really an extension, but it's easiest to present it as one
        name: (
            <FormattedMessage
                defaultMessage="Custom Reporters"
                description="Name of custom reporters extension"
                id="tw.customReporters.name"
            />
        ),
        extensionId: 'procedures_enable_return',
        iconURL: require('../extensions/custom/return.svg'),
		insetIconURL: require('../extensions/icons/turbowarp.svg'),
		customInsetColor: '#ff4d4d',
        description: (
            <FormattedMessage
                defaultMessage="Allow custom blocks to output values and be used as inputs."
                description="Description of custom reporters extension"
                id="tw.customReporters.description"
            />
        ),
        tags: ['tw'],
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Music"
                description="Name for the 'Music' extension"
                id="gui.extension.music.name"
            />
        ),
        extensionId: 'music',
        iconURL: musicIconURL,
        insetIconURL: musicInsetIconURL,
		customInsetColor: '#CF63CF',
        description: (
            <FormattedMessage
                defaultMessage="Play instruments and drums."
                description="Description for the 'Music' extension"
                id="gui.extension.music.description"
            />
        ),
        tags: ['scratch'],
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Pen"
                description="Name for the 'Pen' extension"
                id="gui.extension.pen.name"
            />
        ),
        extensionId: 'pen',
        iconURL: penIconURL,
        insetIconURL: penInsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Draw with your sprites."
                description="Description for the 'Pen' extension"
                id="gui.extension.pen.description"
            />
        ),
        tags: ['scratch'],
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Video Sensing"
                description="Name for the 'Video Sensing' extension"
                id="gui.extension.videosensing.name"
            />
        ),
        extensionId: 'videoSensing',
        iconURL: videoSensingIconURL,
        insetIconURL: videoSensingInsetIconURL,
		customInsetColor: '#74BDDC',
        description: (
            <FormattedMessage
                defaultMessage="Sense motion with the camera."
                description="Description for the 'Video Sensing' extension"
                id="gui.extension.videosensing.description"
            />
        ),
        tags: ['scratch'],
        featured: true
    },
	/*
    {
        name: (
            <FormattedMessage
                defaultMessage="Face Sensor"
                description="Name for the 'Face Sensing' extension"
                id="tw.extension.faceSensing.name"
            />
        ),
        extensionId: 'faceSensing',
        extensionURL: 'https://extensions.turbowarp.org/lab/face-sensing.js',
        iconURL: faceSensingIconURL,
        insetIconURL: faceSensingInsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Sense faces with the camera."
                description="Description for the 'Face Sensing' extension"
                id="tw.extension.faceSensing.description"
            />
        ),
        tags: ['scratch'],
        featured: true
    },
	*/
    {
        name: (
            <FormattedMessage
                defaultMessage="Text to Speech"
                description="Name for the Text to Speech extension"
                id="gui.extension.text2speech.name"
            />
        ),
        extensionId: 'text2speech',
        collaborator: 'Amazon Web Services',
        iconURL: text2speechIconURL,
        insetIconURL: text2speechInsetIconURL,
		customInsetColor: '#9966FF',
        description: (
            <FormattedMessage
                defaultMessage="Make your projects talk."
                description="Description for the Text to speech extension"
                id="gui.extension.text2speech.description"
            />
        ),
        tags: ['scratch'],
        featured: true,
        internetConnectionRequired: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Translate"
                description="Name for the Translate extension"
                id="gui.extension.translate.name"
            />
        ),
        extensionId: 'translate',
        collaborator: 'Google',
        iconURL: translateIconURL,
        insetIconURL: translateInsetIconURL,
		customInsetColor: '#5CB1D6',
        description: (
            <FormattedMessage
                defaultMessage="Translate text into many languages."
                description="Description for the Translate extension"
                id="gui.extension.translate.description"
            />
        ),
        tags: ['scratch'],
        featured: true,
        internetConnectionRequired: true
    },
    {
        name: 'Makey Makey',
        extensionId: 'makeymakey',
        collaborator: 'JoyLabz',
        iconURL: makeymakeyIconURL,
        insetIconURL: makeymakeyInsetIconURL,
		customInsetColor: '#E64D00',
        description: 'Make anything into a key, with more modifications by GaiaWindWave90.',
        tags: ['scratch'],
        featured: true
    },
    {
        name: 'micro:bit',
        extensionId: 'microbit',
        collaborator: 'micro:bit',
        iconURL: microbitIconURL,
        insetIconURL: microbitInsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Connect your projects with the world."
                description="Description for the 'micro:bit' extension"
                id="gui.extension.microbit.description"
            />
        ),
        tags: ['scratch'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: microbitConnectionIconURL,
        connectionSmallIconURL: microbitConnectionSmallIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their micro:bit."
                id="gui.extension.microbit.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/microbit'
    },
    {
        name: 'LEGO MINDSTORMS EV3',
        extensionId: 'ev3',
        collaborator: 'LEGO',
        iconURL: ev3IconURL,
        insetIconURL: ev3InsetIconURL,
		customInsetColor: '#FFBF00',
        description: (
            <FormattedMessage
                defaultMessage="Build interactive robots and more."
                description="Description for the 'LEGO MINDSTORMS EV3' extension"
                id="gui.extension.ev3.description"
            />
        ),
        tags: ['scratch'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: ev3ConnectionIconURL,
        connectionSmallIconURL: ev3ConnectionSmallIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting. Make sure the pin on your EV3 is set to 1234."
                description="Message to help people connect to their EV3. Must note the PIN should be 1234."
                id="gui.extension.ev3.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/ev3'
    },
    {
        name: 'LEGO BOOST',
        extensionId: 'boost',
        collaborator: 'LEGO',
        iconURL: boostIconURL,
        insetIconURL: boostInsetIconURL,
		customInsetColor: '#FFAB19',
        description: (
            <FormattedMessage
                defaultMessage="Bring robotic creations to life."
                description="Description for the 'LEGO BOOST' extension"
                id="gui.extension.boost.description"
            />
        ),
        tags: ['scratch'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: true,
        connectionIconURL: boostConnectionIconURL,
        connectionSmallIconURL: boostConnectionSmallIconURL,
        connectionTipIconURL: boostConnectionTipIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their BOOST."
                id="gui.extension.boost.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/boost'
    },
    {
        name: 'LEGO Education WeDo 2.0',
        extensionId: 'wedo2',
        collaborator: 'LEGO',
        iconURL: wedo2IconURL,
        insetIconURL: wedo2InsetIconURL,
		customInsetColor: '#FF6680',
        description: (
            <FormattedMessage
                defaultMessage="Build with motors and sensors."
                description="Description for the 'LEGO WeDo 2.0' extension"
                id="gui.extension.wedo2.description"
            />
        ),
        tags: ['scratch'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: true,
        connectionIconURL: wedo2ConnectionIconURL,
        connectionSmallIconURL: wedo2ConnectionSmallIconURL,
        connectionTipIconURL: wedo2ConnectionTipIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their WeDo."
                id="gui.extension.wedo2.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/wedo'
    },
    {
        name: 'Go Direct Force & Acceleration',
        extensionId: 'gdxfor',
        collaborator: 'Vernier',
        iconURL: gdxforIconURL,
        insetIconURL: gdxforInsetIconURL,
		customInsetColor: '#4C97FF',
        description: (
            <FormattedMessage
                defaultMessage="Sense push, pull, motion, and spin."
                description="Description for the Vernier Go Direct Force and Acceleration sensor extension"
                id="gui.extension.gdxfor.description"
            />
        ),
        tags: ['scratch'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: gdxforConnectionIconURL,
        connectionSmallIconURL: gdxforConnectionSmallIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their force and acceleration sensor."
                id="gui.extension.gdxfor.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/vernier'
	},
	{
      extensionId: 'https://extensions.turbowarp.org/stretch.js',
      name: 'Stretch',
      description: 'Stretch sprites horizontally or vertically.',
      iconURL: 'https://extensions.turbowarp.org/images/stretch.svg',
      credits: 'GarboMuffin and TheStarWorld',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
     {
        name: 'GamePad',
        extensionId: 'Gamepad',
        tags: ['turbowarp', 'hardware'],
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        twDeveloper: 'GarboMuffin',
        iconURL: gp,
        description: 'Directly access gamepads instead of just mapping buttons to keys.',
        featured: true
    },
    {
        name: 'Physics',
        extensionId: 'https://extensions.turbowarp.org/box2d.js',
        tags: ['turbowarp'],
        extDeveloper: 'griffpatch',
        iconURL: griffpatchPhysicsThumb,
        insetIconURL: griffpatchPhysicsIcon,
        description: 'Box2D Physics extension created by Griffpatch.',
        customInsetColor: '#D9F0FF',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/files.js',
      name: 'Files',
      description: 'Read and download files.',
      iconURL: 'https://extensions.turbowarp.org/images/files.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Pointer Lock',
        extensionId: 'https://extensions.turbowarp.org/pointerlock.js',
        tags: ['turbowarp'],
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        iconURL: pointerlockThumb,
        description: (
            <FormattedMessage
                defaultMessage='A extension to lock the mouse cursor in the stage.'
                description='Scratch utilities'
                id='gui.extension.pointerlock.description'
            />
        ),
        featured: true,
        internetConnectionRequired: false,
        twDeveloper: 'GarboMuffin'
    },
    {
        name: 'Mouse Cursor',
        extensionId: 'https://extensions.turbowarp.org/cursor.js',
        tags: ['turbowarp'],
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        iconURL: 'https://extensions.turbowarp.org/images/cursor.png',
        description: (
            <FormattedMessage
                defaultMessage='A extension to change what the mouse cursor looks like on the stage.'
                description='Scratch utilities'
                id='gui.extension.MouseCursor.description'
            />
        ),
        featured: true,
        internetConnectionRequired: false,
        twDeveloper: 'GarboMuffin'
    },
    {
      extensionId: 'https://extensions.turbowarp.org/runtime-options.js',
      name: 'Runtime Options',
      description: 'Get and modify turbo mode, framerate, interpolation, clone limit, stage size, and more.',
      iconURL: 'https://extensions.turbowarp.org/images/runtime-options.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/fetch.js',
      name: 'Fetch',
      description: 'Make requests to the broader internet.',
      iconURL: 'https://extensions.turbowarp.org/images/fetch.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/text.js',
      name: 'Text',
      description: 'Manipulate characters and text.',
      iconURL: 'https://extensions.turbowarp.org/images/text.svg',
      credits: 'CST1229, BludIsAnLemon and Man-o-Valor',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/local-storage.js',
      name: 'Local Storage',
      description: 'Store data persistently. Like cookies, but better.',
      iconURL: 'https://extensions.turbowarp.org/images/local-storage.svg',
      credits: 'infernostars and GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/true-fantom/base.js',
      name: 'Base',
      description: 'Convert numbers between bases.',
      iconURL: 'https://extensions.turbowarp.org/images/true-fantom/base.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/bitwise.js',
      name: 'Bitwise',
      description: 'Blocks that operate on the binary representation of numbers in computers.',
      iconURL: 'https://extensions.turbowarp.org/images/bitwise.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Skyhigh173/bigint.js',
      name: 'BigInt',
      description: 'Math blocks that work on infinitely large integers (no decimals).',
      iconURL: 'https://extensions.turbowarp.org/images/Skyhigh173/bigint.svg',
      credits: 'Skyhigh173',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/utilities.js',
      name: 'Utilities',
      description: 'A bunch of interesting blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/utilities.svg',
      'original': 'Sheep_maker',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/sound.js',
      name: 'URL Playback',
      description: 'Play sounds from URLs. Previously called \'Sound\'.',
      iconURL: 'https://extensions.turbowarp.org/images/sound.svg',
      credits: 'softed and GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Video',
        extensionId: 'https://extensions.turbowarp.org/Lily/Video.js',
        extDeveloper: 'LilyMakesThings, SharkPool, and Fath11',
        iconURL: 'https://extensions.turbowarp.org/images/Lily/Video.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp'],
        description: 'Play videos from URLs.',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/iframe.js',
      name: 'Iframe',
      description: 'Display webpages or HTML over the stage.',
      iconURL: 'https://extensions.turbowarp.org/images/iframe.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Clay/htmlEncode.js',
      name: 'HTML Encode',
      description: 'Escape untrusted text to safely include in HTML.',
      iconURL: 'https://extensions.turbowarp.org/images/Clay/htmlEncode.svg',
      credits: 'clay-rip',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Clipping and Blending',
        extensionId: 'https://extensions.turbowarp.org/Xeltalliv/clippingblending.js',
        iconURL: clippingblending,
        tags: ['turbowarp', 'graphics'],
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        description: 'Clipping outside of a specified rectangular area and additive color blending.',
        featured: true,
        twDeveloper: 'Vadik1'
    },
    {
      extensionId: 'https://extensions.turbowarp.org/clipboard.js',
      name: 'Clipboard',
      description: 'Read and write from the system clipboard.',
      iconURL: 'https://extensions.turbowarp.org/images/clipboard.svg',
      credits: 'tomyo-code, AdamMady and NamelessCat',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/obviousAlexC/penPlus.js',
      name: 'Pen Plus V7',
      description: 'Advanced rendering capabilities.',
      iconURL: 'https://extensions.turbowarp.org/images/obviousAlexC/penPlus.svg',
      credits: 'ObviousAlexC and Pen-Group',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/penplus.js',
      name: 'Pen Plus V5 (Old)',
      description: 'Replaced by Pen Plus V7.',
      iconURL: 'https://extensions.turbowarp.org/images/penplus.svg',
      credits: 'ObviousAlexC',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Xeltalliv/simple3D.js',
      name: 'Simple 3D',
      description: 'Make GPU accelerated 3D projects easily.',
      iconURL: 'https://extensions.turbowarp.org/images/Xeltalliv/simple3D.png',
      credits: 'Vadik1',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/Skins.js',
      name: 'Skins',
      description: 'Have your sprites render as other images or costumes.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/Skins.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/obviousAlexC/SensingPlus.js',
      name: 'Sensing Plus',
      description: 'An extension to the sensing category.',
      iconURL: 'https://extensions.turbowarp.org/images/obviousAlexC/SensingPlus.svg',
      credits: 'ObviousAlexC',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/CubesterYT/KeySimulation.js',
      name: 'Key Simulation',
      description: 'Simulate key presses and mouse clicks.',
      iconURL: 'https://extensions.turbowarp.org/images/CubesterYT/KeySimulation.svg',
      credits: 'CubesterYT',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Clones+',
        extensionId: 'https://extensions.turbowarp.org/Lily/ClonesPlus.js',
        tags: ['turbowarp', 'categoryexpansion'],
        iconURL: 'https://extensions.turbowarp.org/images/Lily/ClonesPlus.svg',
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        description: 'Expansion of Scratch\'s clone features.',
        featured: true,
        twDeveloper: 'LilyMakesThings'
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/LooksPlus.js',
      name: 'Looks Plus',
      description: 'Expands upon the looks category, allowing you to show/hide, get costume data and edit SVG skins on sprites.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/LooksPlus.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/MoreEvents.js',
      name: 'More Events',
      description: 'Start your scripts in new ways.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/MoreEvents.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/ListTools.js',
      name: 'List Tools',
      description: 'An assortment of new ways to interact with lists.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/ListTools.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/veggiecan/mobilekeyboard.js',
      name: 'Mobile Keyboard',
      description: 'Show the keyboard on mobile devices and get the users input without showing any input modal.',
      iconURL: 'https://extensions.turbowarp.org/images/veggiecan/mobilekeyboard.svg',
      credits: 'veggiecan0419',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NexusKitten/moremotion.js',
      name: 'More Motion',
      description: 'More motion-related blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/NexusKitten/moremotion.svg',
      credits: 'NamelessCat',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/CubesterYT/WindowControls.js',
      name: 'Window Controls',
      description: 'Move, resize, rename the window, enter fullscreen, get screen size, and more.',
      iconURL: 'https://extensions.turbowarp.org/images/CubesterYT/WindowControls.svg',
      credits: 'CubesterYT',
      'original': 'BlueDome77',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/veggiecan/browserfullscreen.js',
      name: 'Browser Fullscreen',
      description: 'Enter and exit fullscreen mode.',
      iconURL: 'https://extensions.turbowarp.org/images/veggiecan/browserfullscreen.svg',
      credits: 'Veggiecan0419',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/shreder95ua/resolution.js',
      name: 'Screen Resolution',
      description: 'Get the resolution of the primary screen.',
      iconURL: 'https://extensions.turbowarp.org/images/shreder95ua/resolution.svg',
      credits: 'shreder95ua',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/XmerOriginals/closecontrol.js',
      name: 'Ask Before Closing Tab',
      description: 'Show a prompt when someone tries to close the tab.',
      iconURL: 'https://extensions.turbowarp.org/images/XmerOriginals/closecontrol.svg',
      credits: 'XmerOriginals',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/navigator.js',
      name: 'Navigator',
      description: 'Details about the user\'s browser and operating system.',
      iconURL: 'https://extensions.turbowarp.org/images/navigator.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/battery.js',
      name: 'Battery',
      description: 'Access information about the battery of phones or laptops. May not work on all devices and browsers.',
      iconURL: 'https://extensions.turbowarp.org/images/battery.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/PwLDev/vibration.js',
      name: 'Vibration',
      description: 'Control the device\'s vibration. Only works on Chrome for Android.',
      iconURL: 'https://extensions.turbowarp.org/images/PwLDev/vibration.svg',
      credits: 'PwLDev',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/TheShovel/CustomStyles.js',
      name: 'Custom Styles',
      description: 'Customize the appearance of variable monitors and prompts in your project.',
      iconURL: 'https://extensions.turbowarp.org/images/TheShovel/CustomStyles.svg',
      credits: 'TheShovel',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NexusKitten/controlcontrols.js',
      name: 'Control Controls',
      description: 'Show and hide the project\'s controls.',
      iconURL: 'https://extensions.turbowarp.org/images/NexusKitten/controlcontrols.svg',
      credits: 'NamelessCat',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/mdwalters/notifications.js',
      name: 'Notifications',
      description: 'Display notifications.',
      iconURL: 'https://extensions.turbowarp.org/images/mdwalters/notifications.svg',
      credits: 'mdwalters',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/XeroName/Deltatime.js',
      name: 'Delta Time',
      description: 'Precise delta timing blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/XeroName/Deltatime.svg',
      credits: 'XeroName',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/ar.js',
      name: 'Augmented Reality',
      description: 'Shows image from camera and performs motion tracking, allowing 3D projects to correctly overlay virtual objects on real world.',
      iconURL: 'https://extensions.turbowarp.org/images/ar.svg',
      credits: 'Vadik1',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true,
    },
    {
      extensionId: 'https://extensions.turbowarp.org/encoding.js',
      name: 'Encoding',
      description: 'Encode and decode strings into their unicode numbers, base 64, or URLs.',
      iconURL: 'https://extensions.turbowarp.org/images/encoding.svg',
      credits: '-SIPC-',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/SoundExpanded.js',
      name: 'Sound Expanded',
      description: 'Adds more sound-related blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/SoundExpanded.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'TurboWarp Temporary Variables',
        extensionId: 'lmsTempVars2',
        iconURL: lilyTempVariablesExtensionIcon,
        tags: ['turbowarp'],
        description: 'Create disposable runtime or thread variables.',
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        credits: 'LilyMakesThings',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/MoreTimers.js',
      name: 'More Timers',
      description: 'Control several timers at once.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/MoreTimers.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/clouddata-ping.js',
      name: 'Ping Cloud Data',
      description: 'Determine whether a cloud variable server is probably up.',
      iconURL: 'https://extensions.turbowarp.org/images/clouddata-ping.svg',
      credits: 'GarboMuffin',
      'original': 'TheShovel',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'CloudLink',
        extensionId: 'https://extensions.penguinmod.com/extensions/MikeDev101/cloudlink.js',
        tags: ['turbowarp'],
        insetIconURL: cloudlinkIcon,
        iconURL: 'https://extensions.penguinmod.com/images/MikeDev101/cloudlink.svg',
        description: 'A powerful WebSocket extension for Scratch.',
        featured: true,
        extDeveloper: 'MikeDev',
        internetConnectionRequired: true
    },
    {
        name: 'Network',
        extensionId: 'https://extensions.turbowarp.org/true-fantom/network.js',
        extDeveloper: 'TrueFantom',
        iconURL: 'https://extensions.turbowarp.org/images/true-fantom/network.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp', 'datamgmt'],
        description: 'Various blocks for interacting with the network.',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/true-fantom/math.js',
      name: 'Math',
      description: 'A lot of operators blocks, from exponentiation to trigonometric functions.',
      iconURL: 'https://extensions.turbowarp.org/images/true-fantom/math.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/true-fantom/regexp.js',
      name: 'RegExp',
      description: 'Full interface for working with Regular Expressions.',
      iconURL: 'https://extensions.turbowarp.org/images/true-fantom/regexp.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/true-fantom/couplers.js',
      name: 'Couplers',
      description: 'A few adapter blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/true-fantom/couplers.svg',
      credits: 'TrueFantom',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/DogeisCut/FormatNumbers.js',
      name: 'Format Numbers',
      description: 'Format large numbers into AD standard, fixed decimal, comma separated, or scientific notation.',
      iconURL: 'https://extensions.turbowarp.org/images/DogeisCut/FormatNumbers.png',
      credits: 'DogeisCut',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'All Menus',
        extensionId: 'https://extensions.penguinmod.com/extensions/Lily/AllMenus.js',
        iconURL: 'https://extensions.turbowarp.org/images/Lily/AllMenus.svg',
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp'],
        description: 'Every dropdown menu for each block, in one extension.',
        extDeveloper: 'LilyMakesThings',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/HackedBlocks.js',
      name: 'Hidden Block Collection',
      description: 'Various \'hacked blocks\' that work in Scratch but are not visible in the palette.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/HackedBlocks.svg',
      credits: 'LilyMakesThings and pumpkinhasapatch',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/Cast.js',
      name: 'Cast',
      description: 'Convert values between types.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/Cast.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/-SIPC-/time.js',
      name: 'Time',
      description: 'Blocks for times, dates, and time zones.',
      iconURL: 'https://extensions.turbowarp.org/images/-SIPC-/time.svg',
      credits: '-SIPC- and SharkPool',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/-SIPC-/consoles.js',
      name: 'Consoles (TW)',
      description: 'Blocks that interact with the JavaScript console built in to your browser\'s developer tools.',
      iconURL: 'https://extensions.turbowarp.org/images/-SIPC-/consoles.svg',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
      credits: '-SIPC-',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/ZXMushroom63/searchApi.js',
      name: 'Search Params',
      description: 'Interact with URL search parameters: the part of the URL after a question mark.',
      iconURL: 'https://extensions.turbowarp.org/images/ZXMushroom63/searchApi.svg',
      credits: 'ZXMushroom63',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
   {
            name: 'ShovelUtils',
            extensionId: 'https://extensions.turbowarp.org/TheShovel/ShovelUtils.js',
            tags: ['turbowarp'],
            iconURL: 'https://extensions.turbowarp.org/images/TheShovel/ShovelUtils.png',
            insetIconURL: turbowarpIcon,
			customInsetColor: '#ff4d4d',
            description: 'A bunch of miscellaneous blocks.',
            featured: true,
            twDeveloper: 'TheShovel and Mio'
        },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/Assets.js',
      name: 'Asset Manager',
      description: 'Add, remove, and get data from various types of assets.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/Assets.svg',
      credits: 'LilyMakesThings and Mio',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/DNin/wake-lock.js',
      name: 'Wake Lock',
      description: 'Prevent the computer from falling asleep.',
      iconURL: 'https://extensions.turbowarp.org/images/DNin/wake-lock.svg',
      credits: 'D-ScratchNinja',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Skyhigh173/json.js',
      name: 'JSON (TW)',
      description: 'Handle JSON strings and arrays.',
      iconURL: 'https://extensions.turbowarp.org/images/Skyhigh173/json.svg',
      credits: 'Skyhigh173 and Mio',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/mbw/xml.js',
      name: 'XML (TW)',
      description: 'Create and extract values from XML.',
      iconURL: 'https://extensions.turbowarp.org/images/mbw/xml.svg',
      credits: 'mybearworld',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/numerical-encoding-2.js',
      name: 'Numerical Encoding V2',
      description: 'Encode strings as numbers for cloud variables. Not compatible with V1 due to using much more efficient format.',
      iconURL: 'https://extensions.turbowarp.org/images/numerical-encoding-2.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/cs2627883/numericalencoding.js',
      name: 'Numerical Encoding V1',
      description: 'Use V2 instead as it is more efficient. V1 only exists for compatibility reasons.',
      credits: 'cs2627883',
	  iconURL: 'https://extensions.turbowarp.org/images/unknown.svg',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/DT/cameracontrols.js',
      name: 'Camera V1',
      description: 'Move the visible part of the stage.',
      iconURL: 'https://extensions.turbowarp.org/images/DT/cameracontrols.svg',
      credits: 'DT',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/TheShovel/CanvasEffects.js',
      name: 'Canvas Effects (TW)',
      description: 'Apply visual effects to the entire stage.',
      iconURL: 'https://extensions.turbowarp.org/images/TheShovel/CanvasEffects.svg',
      credits: 'TheShovel and SharkPool',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Longboost/color_channels.js',
      name: 'RGB Channels',
      description: 'Only render or stamp certain RGB channels.',
      iconURL: 'https://extensions.turbowarp.org/images/Longboost/color_channels.svg',
      credits: 'Longboost',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Zip',
        extensionId: 'https://extensions.turbowarp.org/CST1229/zip.js',
        iconURL: 'https://extensions.turbowarp.org/images/CST1229/zip.svg',
        insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp', 'datamgmt'],
        description: 'Create and edit .zip format files, including .sb3 files.',
        twDeveloper: 'CST1229',
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/CST1229/images.js',
      name: 'Images (TW)',
      description: 'Some blocks for working with images.',
      iconURL: 'https://extensions.turbowarp.org/images/CST1229/images.svg',
      'original': 'CST1229',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/0832/rxFS2.js',
      name: 'rxFS',
      description: 'Blocks for interacting with a virtual in-memory filesystem.',
      iconURL: 'https://extensions.turbowarp.org/images/0832/rxFS2.svg',
      credits: '0832',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NexusKitten/sgrab.js',
      name: 'S-Grab',
      description: 'Get information about Scratch projects and Scratch users.',
      iconURL: 'https://extensions.turbowarp.org/images/NexusKitten/sgrab.svg',
      credits: 'NamelessCat',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NOname-awa/graphics2d.js',
      name: 'Graphics 2D',
      description: 'Blocks to compute lengths, angles, and areas in two dimensions.',
      iconURL: 'https://extensions.turbowarp.org/images/NOname-awa/graphics2d.svg',
      credits: 'NOname-awa',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NOname-awa/more-comparisons.js',
      name: 'More Comparisons',
      description: 'More comparison blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/NOname-awa/more-comparisons.svg',
      credits: 'NOname-awa',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'Tweening',
        extensionId: 'jgTween',
        credits: 'easings.net, Arrow & GarboMuffin',
        description: 'Smoothly animating values using different easing functions and directions.',
        iconURL: 'https://extensions.turbowarp.org/images/JeremyGamer13/tween.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp'],
        featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/rixxyx.js',
      name: 'RixxyX',
      description: 'Various utility blocks.',
      iconURL: 'https://extensions.turbowarp.org/images/rixxyx.svg',
      credits: 'RixTheTyrunt',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/lmsutils.js',
      name: 'Lily\'s Toolbox',
      description: 'Previously called LMS Utilities.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/lmsutils.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/qxsck/data-analysis.js',
      name: 'Data Analysis',
      description: 'Blocks to compute means, medians, maximums, minimums, variances, and modes.',
      iconURL: 'https://extensions.turbowarp.org/images/qxsck/data-analysis.svg',
      credits: 'qxsck',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/qxsck/var-and-list.js',
      name: 'Variable and list',
      description: 'More blocks related to variables and lists.',
      iconURL: 'https://extensions.turbowarp.org/images/qxsck/var-and-list.svg',
      credits: 'qxsck',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/vercte/dictionaries.js',
      name: 'Dictionaries',
      description: 'Use the power of dictionaries in your project.',
      iconURL: 'https://extensions.turbowarp.org/images/vercte/dictionaries.svg',
      credits: 'Vercte',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
        name: 'HTTP',
        extensionId: 'https://extensions.turbowarp.org/godslayerakp/http.js',
        iconURL: 'https://extensions.turbowarp.org/images/godslayerakp/http.svg',
        insetIconURL: turbowarpIcon,
        tags: ['turbowarp'],
        description: 'Comprehensive extension for interacting with external websites.',
        featured: true,
        internetConnectionRequired: true,
        customInsetColor: '#ff4d4d'
    },
    {
      extensionId: 'https://extensions.turbowarp.org/godslayerakp/ws.js',
      name: 'WebSocket',
      description: 'Manually connect to WebSocket servers.',
      iconURL: 'https://extensions.turbowarp.org/images/godslayerakp/ws.png',
      credits: 'RedMan13',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/CubesterYT/Webhooks.js',
      name: 'Webhooks',
      description: 'A modern, very capable Webhook extension.',
      iconURL: 'https://extensions.turbowarp.org/images/CubesterYT/Webhooks.svg',
      credits: 'CubesterYT',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/CommentBlocks.js',
      name: 'Comment Blocks',
      description: 'Annotate your scripts.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/CommentBlocks.svg',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/veggiecan/LongmanDictionary.js',
      name: 'Longman Dictionary',
      description: 'Get the definitions of words from the Longman Dictionary in your projects.',
      iconURL: 'https://extensions.turbowarp.org/images/veggiecan/LongmanDictionary.svg',
      credits: 'veggiecan0419',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Alestore/nfcwarp.js',
      name: 'NFCWarp',
      description: 'Allows reading data from NFC (NDEF) devices. Only works in Chrome on Android.',
      iconURL: 'https://extensions.turbowarp.org/images/Alestore/nfcwarp.svg',
      credits: 'Alestore Games',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/NishiOwO/dectalk.js',
      name: 'DECtalk Text to Speech',
      description: 'Text to speech powered by DECtalk. Does not use an internet connection, so it works offline. English only.',
      iconURL: 'https://extensions.turbowarp.org/images/NishiOwO/dectalk.png',
      credits: 'NishiOwO',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/steamworks.js',
      name: 'Steamworks',
      description: 'Connect your project to Steamworks APIs.',
      iconURL: 'https://extensions.turbowarp.org/images/unknown.svg',
      credits: 'GarboMuffin',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/itchio.js',
      name: 'itch.io',
      description: 'Blocks that interact with the itch.io website. Unofficial.',
      iconURL: 'https://extensions.turbowarp.org/images/itchio.svg',
      credits: 'softed',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
    {
      extensionId: 'https://extensions.turbowarp.org/gamejolt.js',
      name: 'Game Jolt',
      description: 'Blocks that allow games to interact with the GameJolt API. Unofficial.',
      iconURL: 'https://extensions.turbowarp.org/images/gamejolt.png',
      credits: 'softed',
	  tags: ['turbowarp'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
   {
        name: 'Newgrounds',
        extensionId: 'https://extensions.turbowarp.org/obviousAlexC/newgroundsIO.js',
        extDeveloper: 'ObviousAlexC',
        iconURL: 'https://extensions.turbowarp.org/images/obviousAlexC/newgroundsIO.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp', 'datamgmt'],
        description: 'Blocks that allow games to interact with the Newgrounds API.',
        featured: true
    },
	 {
        name: 'Dangerous, But Useful',
        extensionId: 'https://raw.githubusercontent.com/David-Orangemoon/Modified-Extension-Loader-Turbowarp/main/custom%20extensions/UpgradedDangerousBusUseful.js',
        iconURL: 'https://raw.githubusercontent.com/David-Orangemoon/Modified-Extension-Loader-Turbowarp/main/extendedGallery/Icons/DBU.svg',
		insetIconURL: turbowarpIcon,
		customInsetColor: '#ff4d4d',
        tags: ['turbowarp'],
        description: 'Dangerous Utility Blocks!',
		extDeveloper: 'ObviousAlexC',
        featured: true
		
    },
    {
      extensionId: 'https://extensions.turbowarp.org/Lily/McUtils.js',
      name: 'McUtils',
      description: 'Helpful utilities for any fast food employee.',
      iconURL: 'https://extensions.turbowarp.org/images/Lily/McUtils.png',
      credits: 'LilyMakesThings',
	  tags: ['turbowarp', 'jokes'],
      insetIconURL: turbowarpIcon,
      customInsetColor: '#ff4d4d',
	  featured: true
    },
	{
        name: (
            <FormattedMessage
                defaultMessage='TurboWarp Extension Gallery'
                description='Name of extensions.turbowarp.org in extension library'
                id='tw.extensionGallery.name'
                values={{
                    APP_NAME: 'TurboWarp'
                }}
            />
        ),
        href: 'https://extensions.turbowarp.org/',
        extensionId: 'special_turbowarpExtensionLibrary',
        iconURL: TWgalleryIcon,
        description: (
            <FormattedMessage
                // eslint-disable-next-line max-len
                defaultMessage='We list many TurboWarp extensions here for convenience, but you can find even more on extensions.turbowarp.org.'
                description='Description of extensions.turbowarp.org in extension library'
                id='tw.extensionGallery.description'
            />
        ),
        tags: ['tw', 'turbowarp', 'library'],
        featured: true
    },
	//Exts
	{
        name: 'Wonder Blocks',
        extensionId: 'wonderblocks',
        iconURL: require('../extensions/gaiamod/WonderBlocks.png'),
	    insetIconURL: require('../extensions/icons/gaiamod.png'),
		customInsetColor: '#2D2DD2',
        tags: ['gaia', 'preload'],
        description: 'Some mysterious blocks.',
        collaborator: 'GaiaWindWave90',
        featured: true,
        incompatibleWithScratch: true
    },
	 {
        name: 'App Utilities',
        extensionId: 'appmaker',
        iconURL: require('../extensions/librekitten/appmaker/appmaker.svg'),
	    insetIconURL: require('../extensions/librekitten/appmaker/software-small.svg'),
        tags: ['other', 'preload'],
		collaborator: 'LibreKitten',
        description: 'Develop apps in PotentiaMod.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Web Server',
        extensionId: 'server',
        collaborator: 'LibreKitten',
        iconURL: require('../extensions/librekitten/server/server.svg'),
	    insetIconURL: require('../extensions/librekitten/server/server-small.svg'),
		tags: ['other', 'preload', 'new'],
        description: 'Build a web server that can host an API and simple websites.',
        incompatibleWithScratch: true,
		isNew: true,
        featured: true
    },
	{
        name: 'Cozmo',
        extensionId: 'cozmo',
        tags: ['cognimates', 'preload'],
		isNew: false,
        iconURL: require('../extensions/cognimates/cozmo-ext.png'),
		insetIconURL: require('../extensions/cognimates/cozmo-small.jpg'),
		customInsetColor: '#FFFFFF',
		collaborator: 'Anki',
        description: 'Play with Cozmo in PotentiaMod.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Tinkibot',
        extensionId: 'tinkibot',
		tags: ['preload'],
		isNew: false,
        iconURL: require('../extensions/tinkibot/tinkibot.png'),
		insetIconURL: require('../extensions/tinkibot/tinkimo-small.png'),
		customInsetColor: '#FFFFFF',
		collaborator: 'Tinkimo',
        description: 'Control one or more Tinkibots',
        featured: true,
        internetConnectionRequired: false,
        incompatibleWithScratch: true
    },
  {
    name: 'Google Maps',
    extensionId: "googleMap",
    collaborator: "Champierre, TYiC",
	tags: ['preload'],
	isNew: false,
	iconURL: require('../extensions/googleMap/googleMap.png'),
	insetIconURL: require('../extensions/googleMap/googleMap-small.png'),
    description: 'Display geographic location using the latitude and longitude coordinates (Experimental).',
    featured: true,
    disabled: false,
    internetConnectionRequired: true,
    useAutoScan: false,
    helpLink: "https://github.com/estea8968/scratch3-internet",
        incompatibleWithScratch: true
  },
	{
        name: 'Ruby',
        extensionId: 'ruby',
        tags: ['preload'],
		isNew: false,
        iconURL: require('../extensions/smalruby-ruby/smalruby-ruby.svg'),
	    insetIconURL: require('../extensions/smalruby-ruby/smalruby-ruby-small.svg'),
		collaborator: 'SmallRuby',
        description: 'Use Ruby methods in PotentiaMod.',
        featured: true,
        disabled: false,
        bluetoothRequired: false,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
        incompatibleWithScratch: true
    },
	{
        name: 'Alexa',
        extensionId: 'alexa',
        tags: ['cognimates', 'preload'],
		isNew: false,
        iconURL: require('../extensions/cognimates/Alexa_extension.png'),
		collaborator: 'Amazon',
        description: 'Talk to Alexa in PotentiaMod.',
        featured: true,
        incompatibleWithScratch: true
    },
  {
    name:'Google Sheets',
    extensionId: "rwGoogle",
    collaborator: "estea chen, TYiC",
	tags: ['preload'],
	isNew: false,
    iconURL: require('../extensions/rwgoogle/rwgoogle.png'),
	insetIconURL: require('../extensions/rwgoogle/clound-small.png'),
    description: 'Read and write Google Sheets and Google Forms.',
    featured: true,
    disabled: false,
    // bluetoothRequired: false,
    internetConnectionRequired: true,
    // launchPeripheralConnectionFlow: false,
    useAutoScan: false,
    helpLink: "https://github.com/estea8968/scratch3-internet",
        incompatibleWithScratch: true
  },
	{
        name: 'QR Code',
        extensionId: 'qrcode',
        tags: ['preload'],
		isNew: false,
        collaborator: 'Sugiura Lab',
        iconURL: require('../extensions/qrcode/qrcode.png'),
		insetIconURL: require('../extensions/qrcode/qrcode-small.svg'),
		description: 'Scans things with a QR Code extension.',
        featured: true,
        disabled: false,
        internetConnectionRequired: false,
        bluetoothRequired: false,
        incompatibleWithScratch: true
    },
	{
    name: "LineNotify",
    extensionId: "linenotify",
    collaborator: "estea chen",
	tags: ['preload'],
	isNew: false,
    iconURL: require('../extensions/linenotify/linenotify.svg'),
	insetIconURL: require('../extensions/linenotify/linenotify_small.svg'),
    description: "Use Line Notify to send messages.",
    featured: true,
    disabled: false,
    internetConnectionRequired: true,
    bluetoothRequired: false,
    incompatibleWithScratch: true
  },
	{
        name: 'KidsBoard',
        extensionId: 'kidsboard',
        collaborator: 'Nekoma Manufacturing',
        iconURL: require('../extensions/kidsboard/kidsboard.svg'),
	    insetIconURL: require('../extensions/kidsboard/kidsboard-small.svg'),
		tags: ['preload'],
		isNew: false,
        description: 'Connect KidsBoard via Bluetooth to operate the LEDs, buttons, speaker, and sensors.',
        featured: true,
        bluetoothRequired: true,
        incompatibleWithScratch: true
    },
	{
        name: 'EIM Messaging',
        extensionId: 'eim',
        iconURL: require('../extensions/eim/illustration.jpg'),
		insetIconURL: require('../extensions/eim/small.svg'),
        tags: ['preload'],
		isNew: false,
		collaborator: 'CodeLab',
        description: 'Everything is a mesage! Contains capabilities of all the other extensions.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Line',
        extensionId: 'line',
        collaborator: 'Ankurugranpa',
        iconURL: require('../extensions/line/line.png'),
	    insetIconURL: require('../extensions/line/line-small.png'),
		customInsetColor: '#45C505',
		tags: ['special', 'othermods'],
        description: 'Connect to LINE message API!',
        featured: true,
        disabled: false,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        incompatibleWithScratch: true
    }, 
	{
        name: 'Face Emotion Sensing',
        extensionId: 'poseFace',
        tags: ['preload'],
		isNew: false,
        iconURL: require('../extensions/poseFace/pose-face.png'),
		insetIconURL: require('../extensions/poseFace/pose-face-small.svg'),
		collaborator: 'Raise Playground',
        description: 'Sense face movement with the camera with added emotion detection.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Body Sensing',
        extensionId: 'poseBody',
        tags: ['preload'],
		isNew: false,
        iconURL: require('../extensions/poseBody/pose-body.png'),
		insetIconURL: require('../extensions/poseBody/pose-body-small.svg'),
		collaborator: 'Raise Playground',
        description: 'Sense body position with the camera.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Hand Sensing',
        extensionId: 'poseHand',
        tags: ['preload'],
		isNew: false,
        iconURL: require('../extensions/poseHand/pose-hand.png'),
		insetIconURL: require('../extensions/poseHand/pose-hand-small-3.svg'),
		collaborator: 'Raise Playground',
        description: 'Sense hand position with the camera.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Object Detection',
        extensionId: 'objectDetection',
		tags: ['preload'],
		isNew: false,
        iconURL: require('../extensions/objectDetection/objectdetection.png'),
		insetIconURL: require('../extensions/objectDetection/objectdetectionsmall.svg'),
        description: 'Detect and identify objects in the camera view.',
		collaborator: 'Raise Playground',
        featured: true,
        incompatibleWithScratch: true
    },
	{
    name: "Text Sentiment",
    extensionId: "textSentiment",
    collaborator: "TYiC",
	tags: ['preload'],
	isNew: false,
    iconURL: require('../extensions/textSentiment/textSentiment.png'),
	insetIconURL: require('../extensions/textSentiment/textSentiment-small.png'),
    description: "Text Sentiment.",
    featured: true,
    disabled: false,
    internetConnectionRequired: true,
    useAutoScan: false,
    helpLink: "https://github.com/estea8968/scratch3-internet",
    incompatibleWithScratch: true
  },
  	{
        name: 'Smart Lumies',
        extensionId: 'smartLumies',
        collaborator: 'PlusPlus',
        iconURL: require('../extensions/smart-lumies/smart-lumies.png'),
	    insetIconURL: require('../extensions/smart-lumies/smart-lumies-small.svg'),
        description: 'Have fun with Smart Lumies Cube in PotentiaMod!',
		tags: ['preload'],
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
		connectionIconURL: require('../extensions/smart-lumies/smart-lumies-illustration.svg'),
        connectionSmallIconURL: require('../extensions/smart-lumies/smart-lumies-small.svg'),
        connectionTipIconURL: require('../extensions/smart-lumies/smart-lumies-button-illustration.svg'),
        connectingMessage: 'Have your Cube nearby.',
        helpLink: 'https://smartlumies.com',
        incompatibleWithScratch: true
    },
	{
        name: 'Magic Blue UU',
        extensionId: 'magicBlueUU',
        collaborator: 'PlusPlus',
        iconURL: require('../extensions/magicBlueUU/magicBlueUU.png'),
	    insetIconURL: require('../extensions/magicBlueUU/magicBlueUU-small.svg'),
		tags: ['preload'],
        description: (
            <FormattedMessage
                defaultMessage='Magic Blue UU extension.'
                description='Description for the Magic Blue UU extension'
                id='gui.extension.magicBlueUU.description'
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: false,
        launchPeripheralConnectionFlow: false,
        useAutoScan: false,
        connectingMessage: (
            <FormattedMessage
                defaultMessage='Connecting'
                description='Have your Magic Blue UU nearby.'
                id='gui.extension.magicBlueUU.connectingMessage'
            />
        )
    },
	{
        name: 'Smart Lights',
        extensionId: 'hue',
        tags: ['cognimates', 'preload'],
		isNew: false,
        iconURL: require('../extensions/cognimates/Hue_extension.png'),
		collaborator: 'Cognimates',
        description: 'Blocks used for changing and modifying lights.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Feelings',
        extensionId: 'sentiment',
        tags: ['cognimates', 'preload'],
		isNew: false,
        iconURL: require('../extensions/cognimates/sentiment_ext.png'),
		insetIconURL: require('../extensions/cognimates/sentiment-small.svg'),
		collaborator: 'Cognimates',
        description: 'Detects feelings',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Wemo',
        extensionId: 'wemo',
        tags: ['cognimates', 'preload'],
		isNew: false,
        iconURL: require('../extensions/cognimates/wemo_ext.png'),
		collaborator: 'Cognimates',
        description: 'Play with Wemo in PotentiaMod.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: (
            <FormattedMessage
                defaultMessage="HighClass"
                description="Name of HighClass extension"
                id="sn.hc.name"
            />
        ),
        extensionId: 'hc',
		tags: ['preload'],
		isNew: false,
		collaborator: 'Cubix Entertainment',
        iconURL: require('../extensions/hc/hc.svg'),
	    insetIconURL: require('../extensions/hc/hc-small.svg'),
        description: (
            <FormattedMessage
                defaultMessage="Special Blocks that make development alot easier. Also compatible with PotentiaMod."
                description="Description of HighClass extension"
                id="sn.hc.description"
            />
        ),
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Snap"
                description="Name of Snext Audio Player extension"
                id="sn.snap.name"
            />
        ),
        extensionId: 'snap',
		tags: ['preload'],
		isNew: false,
		collaborator: 'Cubix Entertainment',
        iconURL: require('../extensions/snap/snap.svg'),
	    insetIconURL: require('../extensions/snap/snap-small.svg'),
        description: (
            <FormattedMessage
                defaultMessage="SNext Audio Player or SNAP is an extension developed to allow developers to play audio from an external source."
                description="Description of SNext Audio Player extension"
                id="sn.snap.description"
            />
        ),
        featured: true,
        internetConnectionRequired: true,
        incompatibleWithScratch: true
    },
	{
        name: (
            <FormattedMessage
                defaultMessage="Robobo"
                description="Robobo 3.0 Extension"
                id="gui.extension.robobo.name"
            />
        ),
        extensionId: 'robobo',
        iconURL: require('../extensions/robobo/robobo.png'),
	    insetIconURL: require('../extensions/robobo/robobo-small.svg'),
		tags: ['preload'],
		isNew: false,
		collaborator: 'MINT',
        description: (
            <FormattedMessage
                defaultMessage="Robobo extension."
                description="Description for the 'Music' extension"
                id="gui.extension.robobo.description"
            />
        ),
        featured: true,
        internetConnectionRequired: true,
        incompatibleWithScratch: true
    },    
	{
    name: 'LEGO Mario',
    extensionId: 'legoMario',
    collaborator: 'bricklife',
    iconURL: require('../extensions/legomario/legomario.png'),
    insetIconURL: require('../extensions/legomario/legomario-small.svg'),
    description: 'Know what he\'s doing!',
	tags: ['preload'],
	isNew: false,
    featured: true,
    disabled: false,
    bluetoothRequired: true,
    internetConnectionRequired: true,
    launchPeripheralConnectionFlow: true,
    useAutoScan: true,
    connectionIconURL: require('../extensions/legomario/legomario-illustration.svg'),
    connectionSmallIconURL: require('../extensions/legomario/legomario-small.svg'),
    connectionTipIconURL: require('../extensions/legomario/legomario-button-illustration.svg'),
    connectingMessage: 'Connecting',
    helpLink: 'https://scratch.mit.edu/boost',
    incompatibleWithScratch: true
    },
	{
    name: 'LEGO Luigi',
    extensionId: 'legoLuigi',
    collaborator: 'bricklife',
    iconURL: require('../extensions/legoluigi/legoluigi.png'),
    insetIconURL: require('../extensions/legoluigi/legoluigi-small.svg'),
    description: 'Know what he\'s doing!',
	tags: ['preload'],
	isNew: false,
    featured: true,
    disabled: false,
    bluetoothRequired: true,
    internetConnectionRequired: true,
    launchPeripheralConnectionFlow: true,
    useAutoScan: true,
    connectionIconURL: require('../extensions/legoluigi/legoluigi-illustration.svg'),
    connectionSmallIconURL: require('../extensions/legoluigi/legoluigi-small.svg'),
    connectionTipIconURL: require('../extensions/legoluigi/legoluigi-button-illustration.svg'),
    connectingMessage: 'Connecting',
    helpLink: 'https://scratch.mit.edu/boost',
    incompatibleWithScratch: true
    },
	{
    name: 'LEGO Peach',
    extensionId: 'legoPeach',
    collaborator: 'bricklife',
    iconURL: require('../extensions/legopeach/legopeach.png'),
    insetIconURL: require('../extensions/legopeach/legopeach-small.svg'),
    description: 'Know what she\'s doing!',
	tags: ['preload'],
	isNew: false,
    featured: true,
    disabled: false,
    bluetoothRequired: true,
    internetConnectionRequired: true,
    launchPeripheralConnectionFlow: true,
    useAutoScan: true,
    connectionIconURL: require('../extensions/legopeach/legopeach-illustration.svg'),
    connectionSmallIconURL: require('../extensions/legopeach/legopeach-small.svg'),
    connectionTipIconURL: require('../extensions/legopeach/legopeach-button-illustration.svg'),
    connectingMessage: 'Connecting',
    helpLink: 'https://scratch.mit.edu/boost',
    incompatibleWithScratch: true
    },
	{
        name: 'OneGpio Arduino',
        extensionId: 'onegpioArduino',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: require('../extensions/onegpioArduino/onegpioArduino.png'),
	    insetIconURL: require('../extensions/onegpioArduino/onegpioArduino-small.png'),
        description: 'OneGPIOArduino',
        tags: ['preload'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/',
        incompatibleWithScratch: true
    },
    {
        name: 'OneGpio Raspberry Pi',
        extensionId: 'onegpioRpi',
        collaborator: 'Mr. Y\'s Lab',
        iconURL: require('../extensions/onegpioRpi/onegpioRpi.png'),
	    insetIconURL: require('../extensions/onegpioRpi/onegpioRpi-small.png'),
        description: 'OneGPIORpi',
        tags: ['preload'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/',
        incompatibleWithScratch: true

    },
    {
        name: 'OneGpio Picoboard',
        extensionId: 'onegpioPicoboard',
        collaborator: 'Mr. Y\'s Lab',
		iconURL: require('../extensions/onegpioPicoboard/onegpioPicoboard.jpg'),
	    insetIconURL: require('../extensions/onegpioPicoboard/onegpioPicoboard-small.png'),
        description: 'OneGPIOPicoboard',
        tags: ['preload'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/',
        incompatibleWithScratch: true

    },
    {
        name: 'OneGpio Playground Express',
        extensionId: 'onegpioCpx',
        collaborator: 'Mr. Y\'s Lab',
		iconURL: require('../extensions/onegpioCpx/onegpioCpx.jpg'),
	    insetIconURL: require('../extensions/onegpioCpx/onegpioCpx-small.png'),
        description: 'OneGPIOCpx',
        tags: ['preload'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/',
        incompatibleWithScratch: true

    },
    {
        name: 'OneGpio RoboHAT MM1',
        extensionId: 'onegpioRoboHAT',
        collaborator: 'Mr. Y\'s Lab',
		iconURL: require('../extensions/onegpioRoboHAT/onegpioRoboHAT.png'),
	    insetIconURL: require('../extensions/onegpioRoboHAT/onegpioRoboHAT-small.png'),
        description: 'OneGPIORoboHAT',
        tags: ['preload'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/',
        incompatibleWithScratch: true

    },
    {
        name: 'OneGpio Raspberry Pi Pico',
        extensionId: 'onegpioRpiPico',
        collaborator: 'Mr. Y\'s Lab',
		iconURL: require('../extensions/onegpioRpiPico/onegpioRpiPico.png'),
	    insetIconURL: require('../extensions/onegpioRpiPico/onegpioRpiPico-small.png'),
        description: 'onegpioRpiPico',
        tags: ['preload'],
        featured: true,
        internetConnectionRequired: true,
        bluetoothRequired: false,
        helpLink: 'https://mryslab.github.io/s3-extend/',
        incompatibleWithScratch: true

    },
	//Champierre
	{
        name: 'ChatGPT2Scratch',
        extensionId: 'chatgpt2scratch',
		iconURL: require('../extensions/chatgpt2scratch/chatgpt2scratch.png'),
	    insetIconURL: require('../extensions/chatgpt2scratch/chatgpt2scratch-small.png'),
        collaborator: 'ichiroc',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['preload', 'ai'],
        description: 'Interact with ChatGPT in Scratch!',
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: 'ML2Scratch',
        extensionId: 'ml2scratch',
		iconURL: require('../extensions/ml2scratch/ml2scratch.png'),
	    insetIconURL: require('../extensions/ml2scratch/ml2scratch-small.png'),
		collaborator: 'champierre',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['preload', 'ai'],
        description: 'Lets you train with Machine Learning blocks.',
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: 'TM2Scratch',
        extensionId: 'tm2scratch',
        iconURL: require('../extensions/tm2scratch/tm2scratch.png'),
	    insetIconURL: require('../extensions/tmpose2scratch/tmpose2scratch.png'),
		collaborator: 'Tsukurusha, YengawaLab and Google',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['preload', 'ai'],
        description: 'Lets you train with images and audio.',
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: 'TMPose2Scratch',
        extensionId: 'tmpose2scratch',
        iconURL: require('../extensions/tmpose2scratch/tmpose2scratch.png'),
	    insetIconURL: require('../extensions/tmpose2scratch/tmpose2scratch-small.png'),
		collaborator: 'champierre',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['preload', 'ai'],
        description: 'Lets you train with poses.',
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: 'HandPose2Scratch',
        extensionId: 'handpose2scratch',
        collaborator: 'champierre',
        description: 'Hand tracking in Scratch.',
        iconURL: require('../extensions/handpose2scratch/handpose2scratch.png'),
	    insetIconURL: require('../extensions/handpose2scratch/handpose2scratch-small.png'),
        tags: ['preload', 'ai'],
        internetConnectionRequired: true,
        featured: true,
        incompatibleWithScratch: true
    },	
    {
        name: 'Posenet2Scratch',
        extensionId: 'posenet2scratch',
        iconURL: require('../extensions/posenet2scratch/posenet2scratch.png'),
	    insetIconURL: require('../extensions/posenet2scratch/posenet2scratch-small.png'),
        collaborator: 'champierre',
        featured: true,
        bluetoothRequired: false,
        internetConnectionRequired: true,
        tags: ['preload', 'ai'],
        description: 'Detect human poses quickly and accurately with a normal WebCam without using a special device',
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: 'Facemesh2scratch',
        extensionId: 'facemesh2scratch',
        iconURL: require('../extensions/facemesh2scratch/facemesh2scratch.png'),
	    insetIconURL: require('../extensions/facemesh2scratch/facemesh2scratch-small.png'),
        collaborator: 'champierre',
        internetConnectionRequired: true,
        tags: ['preload', 'ai'],
        description: 'Use facetracking in your projects!',
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: 'Scratch2WebSerialAPI',
        extensionId: 'scratch2webserialapi',
        iconURL: require('../extensions/scratch2webserialapi/scratch2webserialapi.png'),
	    insetIconURL: require('../extensions/scratch2webserialapi/scratch2webserialapi-small.png'),
        collaborator: 'champierre',
        internetConnectionRequired: true,
        tags: ['preload', 'iot'],
        description: 'Do more complex things with hardware via the serial ports.',
        featured: true,
        incompatibleWithScratch: true
    },
    {
        name: 'ImageClassifer2Scratch',
        extensionId: 'ic2scratch',
        iconURL: require('../extensions/ic2scratch/ic2scratch.png'),
	    insetIconURL: require('../extensions/ic2scratch/ic2scratch-small.png'),
        collaborator: 'champierre',
        internetConnectionRequired: true,
        tags: ['preload', 'ai'],
        description: 'Image Classification Blocks.',
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'scratch2maqueen',
        extensionId: 'scratch2maqueen', // update reference once file names are updated
        tags: ['preload'],
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: true,
        iconURL: require('../extensions/scratch2maqueen/scratch2maqueen.png'),
	    insetIconURL: require('../extensions/scratch2maqueen/scratch2maqueen-small.png'),
        description: 'Control DFRobot Maqueen.',
        featured: true,
        collaborator: 'Vernier',
        incompatibleWithScratch: true
    },
	//PenguinMod Extensions
	{
        name: 'PenguinMod Runtime',
        extensionId: 'jgRuntime',
        iconURL: require('../extensions/penguinmod/extensions/runtime.svg'),
		insetIconURL: require('../extensions/icons/penguinmod.svg'),
		customInsetColor: '#00c3ff',
        description:'Blocks for modifying project data and settings from PenguinMod itself.',
        collaborator: 'PenguinMod',
        tags: ['pm', 'preload'],
		featured: true,
        incompatibleWithScratch: true
    },
	 {
        name: 'Prism',
        extensionId: 'jgPrism',
        tags: ['pm', 'preload'],
        iconURL: require('../extensions/penguinmod/extensions/prism.png'),
		insetIconURL: require('../extensions/icons/penguinmod.svg'),
		customInsetColor: '#00c3ff',
		collaborator: 'PenguinMod',
        description: 'Blocks for specific use-cases or major convenience.',
        featured: true,
        incompatibleWithScratch: true
    },
	 {
        name: 'Motion Expansion',
        extensionId: 'pmMotionExpansion',
        iconURL: require('../extensions/penguinmod/extensions/motion_expanded.png'),
		insetIconURL: require('../extensions/icons/penguinmod.svg'),
		customInsetColor: '#00c3ff',
        description: 'More small motion blocks for movement or collision.',
        tags: ['pm', 'preload'],
		collaborator: 'PenguinMod',
		featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'Scratch Authentication',
        extensionId: 'jgScratchAuthenticate',
        iconURL: require('./penguinmod/extensions/scratchauth2.svg'),
		insetIconURL: require('../extensions/icons/penguinmod.svg'),
		customInsetColor: '#00c3ff',
		collaborator: 'PenguinMod',
		tags: ['pm', 'preload'],
        description: "Interact with Scratch Authentication to prove the player is a real scratch user.",
        featured: true,
        incompatibleWithScratch: true
     },
    {
        name: 'Stage Camera',
        extensionId: 'pmCamera',
        iconURL: pmCameraExtensionIcon,
        tags: ['penguinmod'],
        description: (
            <FormattedMessage
                defaultMessage="Allows the camera to move around anywhere on the stage."
                description="The description for the PenguinMod Camera extension."
                id="pm.extension.camera.description"
            />
        ),
        credits: 'Inspired by⠀⠀⠀⠀⠀⠀ DT-is-not-available',
        featured: true
    },
    {
        name: 'Resolution',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/Resolution.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/Resolution.svg',
        tags: ['penguinmod', 'graphics'],
        description: 'Provides utility blocks that simplify the creation of projects with dynamic resolution support.',
        extDeveloper: 'DogeisCut',
        featured: true
	},
    {
        name: 'Sound Systems',
        extensionId: 'jgExtendedAudio',
        iconURL: jgExtendedAudioExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion', 'noisemaker'],
        description: 'An audio grouping system for more intensive audio work.',
        featured: true
	},
    {
        name: 'Looks Expanded',
        extensionId: 'https://sharkpool-sp.github.io/SharkPools-Extensions/extension-code/Looks-Expanded.js',
        iconURL: sharkpoolLooksExpandedIcon,
        tags: ['penguinmod', 'categoryexpansion', 'graphics'],
        description: 'Expansion of the Looks Category.',
        extDeveloper: 'SharkPool, CST1229',
        featured: true
    },
    {
        name: 'Events Expansion',
        extensionId: 'pmEventsExpansion',
        iconURL: pmEventsExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'More events for sending & receiving information, notifing specific sprites or better control when things should happen.',
        featured: true,
        credits: 'Some blocks from LilyMakesThings'
    },
    {
        name: 'Controls Expansion',
        extensionId: 'pmControlsExpansion',
        iconURL: pmControlsExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'More control blocks for animations, complex systems or cleaner one-time use blocks.',
        featured: true,
        credits: '"new thread" by CubesterYT, CST1229, SharkPool'
    },
    {
        name: 'Sensing Expansion',
        extensionId: 'pmSensingExpansion',
        iconURL: pmSensingExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: "More sensing blocks for specific use cases or interacting with the user's device.",
        credits: 'Some blocks from SharkPool-SP',
        featured: true
    },
    {
        name: 'Operators Expansion',
        extensionId: 'pmOperatorsExpansion',
        iconURL: pmOperatorsExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion', 'math'],
        description: 'More operators like nand, nor, character code to character, reading multiple lined text line by line, etc.',
        featured: true
	},
    {
        name: 'Custom Styles',
        extensionId: 'shovelcss',
        iconURL: theshovelCustomStylesIcon,
        tags: ['penguinmod', 'graphics'],
        description: 'Customize the appearance of variable monitors and prompts in your project.',
        extDeveloper: 'TheShovel',
        featured: true
	},
    {
        name: 'Tailgating',
        extensionId: 'jgTailgating',
        description: 'Have sprites & clones follow behind other sprites & clones by an offset, like RPG party members.',
        iconURL: jgTailgatingExtensionIcon,
        tags: ['penguinmod'],
        featured: true
	},
    {
        name: 'Lighting',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/lighting.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/lighting.avif',
        tags: ['penguinmod', 'graphics'],
        description: 'A fast, powerful and easy-to-use lighting engine powered by WebGL!',
        extDeveloper: 'Gen1xLol',
        isNew: true,
        featured: true
	},
    {
        name: 'Multiple Timers',
        extensionId: 'jgTimers',
        iconURL: jgTimersExtensionIcon,
        tags: ['penguinmod'],
        description: 'Create different timers you can control seperately.',
        eventSubmittor: 'Arrow',
        featured: true
    },
    {
        name: 'Temporary Variables',
        extensionId: 'tempVars',
        iconURL: gsaTempVariablesExtensionIcon,
        tags: ['penguinmod'],
        description: 'Create temporary variables for use in one block stack.',
        featured: true
    },
    {
        name: 'SharkPool\'s Temporary Variables',
        extensionId: 'https://sharkpool-sp.github.io/SharkPools-Extensions/extension-code/Temporary-Variables.js',
        iconURL: spTempVarsIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Create temporary runtime, threaded, sprite & scoped variables.',
        featured: true
	},
    {
        name: 'Storage',
        extensionId: 'jgStorage',
        iconURL: jgStorageExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data after PenguinMod has already been closed out. Basic Server Storage is also included.',
        eventSubmittor: 'Fir & silvxrcat',
        featured: true
	},
    {
        name: 'Scripts',
        extensionId: 'jgScripts',
        iconURL: jgScriptsExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Create compiled scripts with blocks while the project is running.',
        featured: true
	},
    {
        name: 'Random Utilities',
        extensionId: 'https://extensions.penguinmod.com/extensions/Gen1x/random_utils.js',
        iconURL: 'https://extensions.penguinmod.com/images/Gen1x/randomutils.avif',
        tags: ['penguinmod'],
        description: 'Many blocks related to generating random values, including seed-based number generation, true number generation, UUID\'s, random strings, etc.',
        extDeveloper: 'G1nX',
        featured: true
    },
    {
        name: 'HTML iframe Elements',
        extensionId: 'jgIframe',
        iconURL: jgIframeExtensionIcon,
        tags: ['penguinmod'],
        description: 'Blocks to place and move around frames that contain HTML content or websites.',
        featured: true,
        internetConnectionRequired: true
	},
    {
        name: (
            <FormattedMessage
                defaultMessage="Labels"
                description="Name of Proto extension"
                id="jwProto.jwProtoExtension.name"
            />
        ),
        extensionId: 'jwProto',
        iconURL: jwProtoExtensionIcon,
        tags: ['penguinmod'],
        description: (
            <FormattedMessage
                // change this back if you update the extension to have more things
                defaultMessage="Labelling and Placeholders."
                description="Description of Proto extension"
                id="jwProto.jwProtoExtension.description"
            />
        ),
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Perlin Noise"
                description="Name of perlin noise extension"
                id="iygPerlin.iygPerlinExtension.name"
            />
        ),
        extensionId: 'iygPerlin',
        tags: ['penguinmod'],
        iconURL: iygPerlinNoiseExtensionIcon,
        description: (
            <FormattedMessage
                defaultMessage="Blocks for generating and using Perlin noise. Good for generating terrain, clouds, and other things."
                description="Description of perlin noise extension"
                id="iygPerlin.iygPerlinExtension.description"
            />
        ),
        featured: true
	},
    {
        name: 'JavaScript',
        extensionId: 'SPjavascriptV2',
        iconURL: jgJavascriptExtensionIcon,
        tags: ['penguinmod', 'programminglanguage'],
        description: 'Run your own custom code written in JavaScript!',
        featured: true
    },
    {
        name: 'Arrays',
        extensionId: 'jwArray',
        iconURL: jwArrayExtensionThumb,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data efficiently in multi-purpose arrays.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Array Buffers',
        extensionId: 'https://extensions.penguinmod.com/extensions/AndrewGaming587/agBuffer.js',
        iconURL: 'https://extensions.penguinmod.com/images/AndrewGaming587/agBuffer.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Read, parse, and write raw data efficiently using Array Buffers',
        extDeveloper: 'AndrewScripter587',
        isNew: true,
        featured: true
	},
    {
        name: 'Objects',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/dogeiscutObject.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/dogeiscutObject.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data efficiently in multi-purpose objects.',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'Sets',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/dogeiscutSet.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/dogeiscutSet.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store non-repeating, unordered data super efficiently in sets.',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'XML',
        extensionId: 'jwXML',
        iconURL: jwXMLExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Creating, parsing and modifying XML data.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Targets',
        extensionId: 'jwTargets',
        iconURL: jwTargetsExtensionThumb,
        tags: ['penguinmod'],
        description: 'Direct access to sprites and their clones.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Infinity',
        extensionId: 'jwNum',
        iconURL: jwNumExtensionThumb,
        tags: ['penguinmod', 'math'],
        description: 'Advanced number type capable of really big numbers.',
        extDeveloper: 'jwklong',
        credits: 'Naruyoko for ExpantaNum.js',
        featured: true
    },
    {
        name: 'Color',
        extensionId: 'jwColor',
        iconURL: jwColorExtensionThumb,
        tags: ['penguinmod', 'graphics'],
        description: 'Utilities for anything involving colors.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Vector',
        extensionId: 'jwVector',
        iconURL: jwVectorExtensionThumb,
        tags: ['penguinmod', 'math'],
        description: 'Vector type for calculating with X and Y coordinates.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: '3D Vectors & Quaternions',
        extensionId: 'https://extensions.penguinmod.com/extensions/Div/divVecQuat.js',
        iconURL: 'https://extensions.penguinmod.com/images/Div/divVecQuat.svg',
        tags: ['penguinmod', '3d', 'datamgmt', 'math'],
        description: 'Perform 3D Math and Rotations with Vectors and Quaternions',
        extDeveloper: 'Dicuo',
        isNew: true,
        featured: true
    },
    {
        name: 'Lambda',
        extensionId: 'jwLambda',
        iconURL: jwLambdaExtensionThumb,
        tags: ['penguinmod'],
        description: 'Create anonymous functions with arguments and execute them.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Scope',
        extensionId: 'jwScope',
        iconURL: jwScopeExtensionThumb,
        tags: ['penguinmod'],
        description: 'Temporary variables based on block stack. (extra blocks if used with Array extension)',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Pointers',
        extensionId: 'jwPointer',
        iconURL: jwPointerExtensionThumb,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Define references to values. (extra blocks if used with Array extension)',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Integers',
        extensionId: 'jwInt',
        iconURL: jwIntExtensionThumb,
        tags: ['penguinmod', 'math'],
        description: 'Large integers with zero precision loss.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Iterators',
        extensionId: 'https://extensions.penguinmod.com/extensions/Div/divIterators.js',
        iconURL: 'https://extensions.penguinmod.com/images/Div/divIterators.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Transform and iterate over different types of collections and more.',
        extDeveloper: 'Dicuo',
        featured: true
    },
    {
        name: 'Regular Expressions',
        extensionId: 'https://extensions.penguinmod.com/extensions/DogeisCut/dogeiscutRegularExpressions.js',
        iconURL: 'https://extensions.penguinmod.com/images/DogeisCut/dogeiscutRegularExpressions.svg',
        tags: ['penguinmod'],
        description: 'Create, modify, filter, and more with the new regular expression type.',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'MIDI Controller',
        extensionId: 'https://extensions.penguinmod.com/extensions/electricfuzzball_pm/MIDI.js',
        iconURL: 'https://extensions.penguinmod.com/images/electricfuzzball_pm/MIDI.svg',
        tags: ['penguinmod', 'hardware'],
        description: 'Use a MIDI keyboard to interact with projects!',
        extDeveloper: 'FloppyDisk-OSC',
        featured: true
    },
	//Builders
	{
        name: 'PotentiaBuilder',
        href: 'https://potentiamod.github.io/PotentiaBuilder/',
        extensionId: 'special_PotentiaBuilder',
        iconURL: require('../extensions/potentiamod/PotentiaBuilder.svg'),
        description: 'Make your own extensions with a block-based UI.',
		collaborator: 'Started by JeremyGamer13, continued by jwklong, modified by GaiaWindWave90',
        tags: ['potentia', 'builders'],
        featured: true
    },
	{
        name: 'KittenBot Extension Maker',
        href: 'https://kittenbot.github.io/scratch3-extension/',
        extensionId: 'kittenBotExtensionMaker',
		iconURL: require('../extensions/extension-builders/KittenBot.png'),
        description: 'Create extensions with KittenBot!',
        tags: ['other', 'builders'],
        featured: true
    },
	{
        name: 'GaiaBuilder',
        href: 'https://gaiawindwave90.github.io/GaiaBuilder/',
        extensionId: 'special_GaiaBuilder',
        iconURL: require('../extensions/gaiamod/GaiaBuilder.png'),
        description: 'Make your own extensions with ease! Based on CapivaraMod Builder.',
		collaborator: 'Started by JeremyGamer13, continued by jwklong, modified by Ovelhart, later modified by GaiaWindWave90',
        tags: ['gaia', 'builders'],
        featured: true
    },
	{
        name: 'GaiaMod Extension Editor',
        href: 'https://gaiamod-main.github.io/Extension-Editor/',
        extensionId: 'GMExtEditor',
		iconURL: require('../extensions/extension-builders/GaiaExtEditor.svg'),
	    insetIconURL: require('../extensions/extension-builders/GaiaExtEditor-small.svg'),
        description: 'Either create or edit extensions with a modfication of Astra Editor Extension Editor.',
        tags: ['gaia', 'builders'],
        isNew: false,
        featured: true,
    },
    {
        name: 'ExtForge',
        href: 'https://jwklong.github.io/extforge',
        extensionId: 'extforge',
        iconURL: require('../extensions/extension-builders/extforge.svg'),
        description: 'Create extensions with a block-based UI.',
        collaborator: 'jwklong',
        tags: ['pm', 'builders'],
        featured: true
    },
	 {
        name: 'PenguinBuilder',
        href: 'https://penguinbuilder.github.io/editor/',
        extensionId: 'special_PenguinBuilder',
        iconURL: require('../extensions/penguinmod/penguinbuilder.png'),
        description: 'Create your own extensions using Blockly.',
        collaborator:'chickencuber',
        tags: ['pm', 'builders'],
        featured: true
    },
	 {
        name: 'ExtCreate',
        href: 'https://extcreate.snail-ide.com/',
        extensionId: 'special_ExtCreate',
        iconURL: require('../extensions/ext-create/logo.svg'),
        insetIconURL: require('../extensions/ext-create/inset.svg'),
        customInsetColor: '#FFF',
        description: 'Snail IDE version of TurboBuilder. Disabled due to the link not working.',
        collaborator: 'Started by JeremyGamer13, continued by jwklong, modified by nmsderp.',
        tags: ['snailide', 'builders', 'disabled'],
        disabled: true,
        featured: true
    },
    {
        name: 'TurboBuilder',
        href: 'https://turbobuilder.vercel.app/',
        extensionId: 'turboBuilder',
        iconURL: require('../extensions/extension-builders/turbobuilder.png'),
        description: 'Create your own amazing extensions using a scratch-based UI!',
        collaborator: 'Started by JeremyGamer13, continued by jwklong',
        tags: ['tw', 'builders'],
        featured: true
	},
	{
        name: 'TurboBuilder - Dev Branch',
        href: 'https://dev-turbobuilder.vercel.app/',
        extensionId: 'turboBuilderDev',
        iconURL: require('../extensions/extension-builders/turbobuilder-dev.png'),
        description: 'Publicly available developer branch, with the latest features.',
        collaborator: 'Started by JeremyGamer13, continued by jwklong',
        tags: ['tw', 'builders', 'dev'],
        featured: true
    },
	{
        name: 'DinoBuilder',
        href: 'https://dinobuilder.vercel.app',
        extensionId: 'special_dinoBuilder',
        iconURL: require('../extensions/dinosaurmod/dinobuilder.png'),
        description: 'Create your own amazing extensions using a TurboBuilder Mod scratch-based UI!',
        collaborator: 'MrIncredibleMaker',
        tags: ['dm', 'builders'],
        featured: true
    },
	{
        name: 'ElectraBuilder',
        href: 'https://electrabuilder.vercel.app/',
        extensionId: 'special_electraBuilder',
        iconURL: require('../extensions/electramod/electrabuilder.svg'),
        insetIconURL: require('../extensions/electramod/electrabuilder.png'),
        description: 'ElectraMod version of TurboBuilder. Disabled due to the link not working.',
        collaborator: 'Started by JeremyGamer13, continued by jwklong, modified by Aness6040',
        tags: ['em', 'builders'],
		disabled: true,
        featured: true
    },
	{
        name: 'CapivaraBuilder',
        href: 'https://capivaramod.github.io/capivaramodbuilder/',
        extensionId: 'special_capivaraBuilder',
        description: 'CapivaraMod version of TurboBuilder',
		iconURL: require('../extensions/potentiamod/placeholder.png'),
        collaborator: 'Started by JeremyGamer13, continued by jwklong, modified by Ovelhart',
        tags: ['capivaramod', 'builders'],
        featured: true
    },
	//More Ext Galleries besides ones
	{
        name: 'Former VM Extension Collection',
        href: 'https://gaiawindwave90.github.io/VM-to-JS-Extensions/?originSpecial=true',
        extensionId: 'VMExtLibrary',
        iconURL: require('../extensions/potentiamod/vm_library.svg'),
        description: 'Tons of extensions converted from built-ins.\n\nClick on an extension to add it to your project.',
        collaborator: 'Listed in the site',
        tags: ['potentia', 'library'],
        featured: true
    },
	//Turbo
    {
        name: (
            <FormattedMessage
                defaultMessage="TurboWarp Blocks"
                description="Name of the strange 'TurboWarp  Blocks' extension"
                id="tw.twExtension.name"
                values={{
                    APP_NAME
                }}
            />
        ),
        extensionId: 'tw',
        iconURL: require('../extensions/tw/tw.svg'),
		insetIconURL: require('../extensions/icons/turbowarp.svg'),
		customInsetColor: '#ff4d4d',
        description: (
            <FormattedMessage
                defaultMessage="Weird new blocks, with more modifications by GaiaWindWave90."
                description="Description of the strange 'TurboWarp  Blocks' extension"
                id="tw.twExtension.description"
            />
        ),
        tags: ['tw'],
        featured: true,
        incompatibleWithScratch: true
    },
	{
        name: 'PotentiaMod Extra Blocks',
        extensionId: 'potentia',
        iconURL: require('../extensions/potentiamod/pot.svg'),
		insetIconURL: require('../extensions/icons/potentiamod.svg'),
		customInsetColor: '#4800CC',
		isNew: false,
        description: 'A collection of useful, PotentiaMod-exclusive blocks.',
        tags: ['potentia'],
        featured: true,
        incompatibleWithScratch: true
    },
	//Gallery
		
    {
        name: 'PenguinMod Extra Extensions',
        href: 'https://extensions.penguinmod.com',
        extensionId: 'special_penguinmodExtensionLibrary',
        iconURL: require('../extensions/gallery/penguinmod.svg'),
        description: 'See some user-submitted extensions. Opens in a new tab.',
        tags: ['pm', 'library'],
        featured: true
    },
	{
        name: 'SharkPool\'s Extension Collection',
        href: 'https://sharkpool-sp.github.io/SharkPools-Extensions/?originPM=true',
        extensionId: 'special_sharkpoolExtensionLibrary',
        iconURL: require('../extensions/gallery/sharkpool.svg'),
        description: 'Tons of extensions created by SharkPool.',
        collaborator: 'Listed in the site',
        tags: ['sharkpool', 'library'],
        featured: true
    },
     {
        name: 'ArkIDE Extra Extensions',
        href: 'https://gaiawindwave90.github.io/arkide-extensions/',
        extensionId: 'special_arkideExtensionLibrary',
        iconURL: require('../extensions/gallery/arkide.svg'),
        description: 'See some Ark IDE External extensions, even user-submitted. Opens in a new tab.',
        tags: ['arkide', 'library'],
        featured: true
    },
    {
        name: 'ElectraMod Extra Extensions',
        href: 'https://electramod-extensions-gallery.vercel.app',
        extensionId: 'special_electramodExtensionLibrary',
        iconURL: require('../extensions/gallery/electramod.svg'),
        description: 'See some user-submitted, ElectraMod External extensions. Opens in a new tab. Disabled due to the link not working.',
        tags: ['em', 'library'],
		disabled: true,
        featured: true
    },
    {
        name: 'DinosaurMod Extra Extensions',
        href: 'https://dinosaurmod.github.io/extensions/',
        extensionId: 'special_dinosaurmodExtensionLibrary',
        iconURL: require('../extensions/gallery/dinosaurmod.svg'),
        description: 'See some Dinosaurmod and user-submitted extensions. Opens in a new tab.',
        tags: ['dm', 'library'],
        featured: true
    },
    {
        name: 'Snail-IDE Extra Extensions',
        href: 'https://snail-ide-extensions-gallery.vercel.app/',
        extensionId: 'special_snailideExtensionLibrary',
        iconURL: require('../extensions/gallery/snailide.png'),
        description: 'See some Snail-IDE and user-submitted extensions. Opens in a new tab.',
        tags: ['snailide', 'library'],
        featured: true
    },
	{
        name: 'Dash Extra Extensions',
        href: 'https://dashblocks.org/extensions/',
        extensionId: 'special_dashExtensionLibrary',
        iconURL: require('../extensions/gallery/dash.svg'),
        description: 'See some Dash External extensions. Opens in a new tab.',
        tags: ['dash', 'library'],
        featured: true
    },
	{
        name: 'NitroBolt Extra Extensions',
        href: 'https://extensions.nitrobolt.org',
        extensionId: 'special_nbExtensionLibrary',
        iconURL: require('../extensions/gallery/nitrobolt.svg'),
        description: 'See some NitroBolt External extensions. Opens in a new tab.',
        tags: ['nb', 'library'],
        featured: true
    },
	{
        name: 'AstraEditor Extra Extensions',
        href: 'https://editors.astras.top/extensions/',
        extensionId: 'special_aeExtensionLibrary',
        iconURL: require('../extensions/gallery/astraeditor.png'),
        description: 'See some AstraEditor External extensions. Opens in a new tab.',
        tags: ['ae', 'library'],
        featured: true
    },
	{
        name: 'Bilup Extra Extensions',
        href: 'https://extensions.bilup.org/',
        extensionId: 'special_bilupExtensionLibrary',
        iconURL: require('../extensions/gallery/bilup.svg'),
        description: 'See some Bilup External extensions. Opens in a new tab.',
        tags: ['bilup', 'library'],
        featured: true
    },
	{
        name: 'AmpMod Extra Extensions',
        href: 'https://ampmod.codeberg.page/extensions/',
        extensionId: 'special_ampmodExtensionLibrary',
        iconURL: require('../extensions/gallery/ampmod.svg'),
        description: 'See some AmpMod External extensions. Opens in a new tab.',
        tags: ['other', 'library'],
        featured: true
    },
	{
        name: 'OmniBlocks Extra Extensions',
        href: 'https://omniblocks.github.io/extensions/',
        extensionId: 'special_omniblocksExtensionLibrary',
        iconURL: require('../extensions/gallery/omniblocks.svg'),
        description: 'See some OmniBlocks External extensions. Opens in a new tab.',
        tags: ['ob', 'library'],
        featured: true
    },
	{
        name: 'CattyMod Extension Gallery',
        href: 'https://cattymod.app/extensions/',
        extensionId: 'special_cattymodExtensions',
        iconURL: require('../extensions/gallery/cattymod.svg'),
        description: 'Browse and load extensions made for CattyMod.',
        tags: ['cattymod', 'library'],
        featured: true
    },
	{
        name: 'CapivaraMod Extension Gallery',
        href: 'https://capivaramod.github.io/extensions/',
        extensionId: 'CapivaramodExtensionLibrary',
        iconURL: require('../extensions/gallery/capivaramod.png'),
        description: 'Learn more about extensions at capivaramod.github.io/extensions/.',
        tags: ['capivaramod', 'library'],
        featured: true
    },
	{
        name: 'Mistium\'s Extensions Gallery',
        href: 'https://extensions.mistium.com/',
        extensionId: 'special_mistiumExtensionLibrary',
        iconURL: require('../extensions/gallery/mistwarp.svg'),
        description: 'Extensions made by Mistium',
        tags: ['mw', 'library'],
        featured: true
    },
	{
        name: 'ElmoBear\'s Extension Gallery',
        href: 'https://kylekart.github.io/ScratchExtensions/',
        extensionId: 'special_elmobearExtensionLibrary',
		iconURL: require('../extensions/potentiamod/placeholder.png'),
        description: 'Extensions made by ElmoBear',
        tags: ['elmobear', 'library'],
        featured: true
    },
	{
        name: 'Scratch Repo Mega Extension Gallery',
        href: 'https://scratchmegarepo.pages.dev/extensions',
        extensionId: 'special_scratchmegaExtensionLibrary',
        iconURL: require('../extensions/gallery/ScratchMegaRepo.png'),
        description: 'A mega gallery for most of the extensions',
        tags: ['other', 'library'],
        featured: true
    },
        {
        name: 'Ruby Extension Gallery',
        href: 'https://ruby-devs.vercel.app/gallery',
        extensionId: 'rubyextension',
        iconURL: require('../extensions/gallery/ruby.png'),
        description: 'View the Useful Ruby Team Extensions!',
        collaborator: 'Ruby Team',
        tags: ['ruby', 'library'],
        featured: true
    },
];


const gallerySourceDisplay = {
    potentiamod: {
        name: 'PotentiaMod Extension Gallery',
        href: 'https://potentiamod.github.io/pot-extensions/',
        iconURL: require('../extensions/gallery/potentiamod.svg'),
        tag: 'potentia'
    },
	 gaiamod: {
        name: 'GaiaMod Extension Gallery',
        href: 'https://gaiawindwave90.github.io/gm-extensions/',
        iconURL: require('../extensions/gallery/gaiamod.png'),
        tag: 'gaia'
    },
    turbowarp: {
        name: 'TurboWarp Extension Gallery',
        href: 'https://extensions.turbowarp.org/',
        iconURL: require('../extensions/gallery/turbowarp.svg'),
        tag: 'tw'
    }
};

const createGalleryStatusItem = (sourceId, description) => {
    const source = gallerySourceDisplay[sourceId];
    return {
        name: source.name,
        href: source.href,
        extensionId: `gallery_${sourceId}`,
        iconURL: source.iconURL,
        description,
        tags: [source.tag, 'library'],
        featured: true
    };
};

export const galleryStatusItems = {
	potentiamod: {
        loading: createGalleryStatusItem('potentiamod', 'Loading PotentiaMod extension gallery...'),
        more: createGalleryStatusItem('potentiamod', 'See some user-submitted extensions.'),
        error: createGalleryStatusItem('potentiamod', 'Error loading PotentiaMod extension gallery.')
    },
    gaiamod: {
        loading: createGalleryStatusItem('gaiamod', 'Loading GaiaMod extension gallery...'),
        more: createGalleryStatusItem('gaiamod', 'See some user-submitted extensions.'),
        error: createGalleryStatusItem('gaiamod', 'Error loading GaiaMod extension gallery.')
    },
    turbowarp: {
        loading: createGalleryStatusItem('turbowarp', 'Loading TurboWarp extension gallery...'),
        more: createGalleryStatusItem('turbowarp', 'Learn more about extensions at extensions.turbowarp.org.'),
        error: createGalleryStatusItem('turbowarp', 'Error loading TurboWarp extension gallery. Visit extensions.turbowarp.org to find more extensions.')
    }
};


if (IsSecret) {
const uliblockCommunityGallery = [
{
    name: 'UliBlock Community Gallery',
    extensionId: 'uliblock_community_gallery',
	href: 'https://123asxcqasdc.github.io/turbowarp-extensions/',
    iconURL: require('../extensions/other/uliblock-logo.svg'),
    description: '480+ extensions from 12 community galleries, including author and source information, filters, search, and offline disk caching.',
    tags: ['other'],
    featured: true
},
];

uliblockCommunityGallery.forEach(ext => {
        menuItems.push(ext);
    });
}
/*
----------------------------------------------
### NOTE TO POTENTIAMOD FORKS: ###
Please DO NOT make the extensions below accessible in the editor without livetests!
They are NOT fully developed for people to use and create full projects with!

These extensions could have missing features, cause random errors, broken projects, or even crash the editor!
Moving these into the main extension list will cause people who use your fork to assume they are ready for them to use!

Please keep these in livetests to reduce bug reports on your fork! :)

This was copied from PenguinMod.
----------------------------------------------
*/
if (IsLocal || IsLiveTests) {
const livetests = [
	{
        name: 'Test Extension',
        extensionId: 'test',
        iconURL: require('../extensions/potentiamod/placeholder.png'),
        tags: ['potentia', 'preload', 'dev'],
        description: 'A test extension to see if possible. For developers only.',
        featured: true,
		extensionWarning: true
    },
	{
            name: 'Editor',
            href: 'https://potentiamod.github.io/editor.html',
            extensionId: 'gallery_potentiamodEditor',
            iconURL: require('../extensions/gallery/potentiamod.svg'),
			tags: ['potentia', 'preload', 'dev'],
            description: 'Opens the editor with this tab as the parent, still with the library opened. For developers.',
            featured: true
        },
        {
            name: 'localhost:8601',
            href: 'http://localhost:8601',
            extensionId: 'gallery_potentiamodLocalhost8601',
            iconURL: require('../extensions/potentiamod/placeholder.png'),
			tags: ['potentia', 'preload', 'dev'],
            description: 'Opens localhost:8601 in a new tab with this tab as the parent. For developers',
            featured: true
    },
];
livetests.forEach(ext => {
        menuItems.push(ext);
    });
}


export default menuItems;
