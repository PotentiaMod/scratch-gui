import classNames from 'classnames';
import React from 'react';
import {defineMessages, FormattedMessage, injectIntl, intlShape} from 'react-intl';
import logo from './logo.svg';
import gaiamod from './gaiamod-logo.svg';
import {APP_NAME, MOTTO, SLOGAN, SM_MOTTO, SM_SLOGAN} from '../../lib/brand.js';
import {APP_VERSION} from '../../lib/version.js';
import styles from './footer.css';
import Swal from 'sweetalert2';
import isSurpriseMode from '../../lib/enableSurpriseMode.js';

const urlParams = new URLSearchParams(location.search);
const Local = String(window.location.href).startsWith(`http://localhost:`);
const LiveTests = urlParams.has('livetest');

//Taken from LibreKitten.
const hardRefresh = () => {
    const search = location.search.replace(/[?&]nocache=\d+/, '');
    location.replace(`${location.pathname + search + (search ? '&' : '?')}nocache=${Math.floor(Math.random() * 100000)}`);
};

/*
const eraseData = async () => {
    if (confirm('Please be aware that this will reset all your local data, including the menu positions, custom default projects, Restore Points and backpack. Are you sure you want to continue?')) {
        
        localStorage.clear();
        indexedDB.deleteDatabase('TW_RestorePoints');
        indexedDB.deleteDatabase('TW_Backpack');
        indexedDB.deleteDatabase('p4-local-settings');
        indexedDB.deleteDatabase('p4-large-assets');
        indexedDB.deleteDatabase('tw:library-favorites:extensionLibrary');
        indexedDB.deleteDatabase('tw:theme');
        indexedDB.deleteDatabase('potentiamod:preferences');
        indexedDB.deleteDatabase('potentiamod:closedNews');
        localStorage.setItem(`potentiamod:welcomeFinished`, 'false');
        location.reload();
    }
};
*/

const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.footerContent}>
		<center>
                         <h3 className={styles.info}>
			{(LiveTests || Local) ? 'Development' : `v${APP_VERSION}`}
            </h3>
          <img
                    width="120px"
                    src={logo}
                    alt="PotentiaMod"
                />
                <span className={styles.logomark}>{APP_NAME}</span>
                    <p className={styles.slogan}>{isSurpriseMode ? `${SM_SLOGAN}` : `${SLOGAN}`}</p>
					</center>
					
					<hr></hr>

            <div className={styles.footerColumns}>
                <div className={styles.footerSection}>
				<h3>Websites</h3>
				
                   <a href="editor.html">Editor</a>
                    <a href="?livetest">Live Test</a>
                    <a href="https://potentiamod.github.io/home">Homepage</a>
                    <a href="https://potentiamod.github.io//docs">Documents</a>
                    <a href="https://github.com/PotentiaMod">Source Code</a>
                    <a href="https://potentiamod.github.io/desktop.html">PotentiaMod Desktop</a>
                    <a href="https://potentiamod.github.io/packager">PotentiaMod Packager</a>
                    <a href="https://potentiamod.github.io/pot-extensions">PotentiaMod Extension Gallery</a>				
                </div>
				<div className={styles.footerSection}>
				<h3>Gaia</h3>
				
                    <a href="https://gaiamod-main.github.io/GaiaMod-Packager">GaiaMod Packager</a>
					<a href="https://gaiawindwave90.github.io/GaiaMod">GaiaMod</a>
					<a href="https://gaiamod-main.github.io/">GaiaMod (Legacy)</a>
					<a href="https://gaiawindwave90.github.io/">Gaia Zone</a>
					
                </div>
                <div className={styles.footerSection}>
				<h3>Comunity & Donate</h3>
				
                    <a href="credits.html">Credits</a>
					<a href="privacy.html">Privacy Policy</a>
					<a href="readme.html">Open Readme</a>
					<a
                        href="https://www.facebook.com/profile.php?id=61596744569245"
                        target="_blank"
                        rel="noreferrer"
                    >FaceBook Page</a>
                    <a
                        href="https://www.facebook.com/CrystalMae1990/"
                        target="_blank"
                        rel="noreferrer"
                    >Report an issue</a>
					<a
                        href="https://penguinmod.com/donate"
                        target="_blank"
                        rel="noreferrer"
                    >Donate to PenguinMod</a>
					<a
                        href="https://github.com/sponsors/GarboMuffin"
                        target="_blank"
                        rel="noreferrer"
                    >Donate to TurboWarp</a>
					<a
                        href="https://www.scratchfoundation.org/donate"
                        target="_blank"
                        rel="noreferrer"
                    >Donate to Scratch</a>
                </div>
            </div>
			
			 <div className={styles.footerText}>
                <FormattedMessage
                    // eslint-disable-next-line max-len
                    defaultMessage="{APP_NAME} is not affiliated with Scratch, the Scratch Team, or the Scratch Foundation."
                    description="Disclaimer that TurboWarp is not connected to Scratch"
                    id="tw.footer.disclaimer"
                    values={{
                        APP_NAME
                    }}
                />
            </div>
			
           <hr></hr>
		   
            <div className={styles.footerText}>
                <FormattedMessage
                    // eslint-disable-next-line max-len
                    defaultMessage="Scratch is a project of the Scratch Foundation. It is available for free at {scratchDotOrg}."
                    description="A disclaimer that Scratch requires when referring to Scratch. {scratchDotOrg} is a link with text 'https://scratch.org/'"
                    id="tw.footer.scratchDisclaimer"
                    values={{
                        scratchDotOrg: (
                            <a
                                href="https://scratch.org/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                {'https://scratch.org/'}
                            </a>
                        )
                    }}
                />
            </div>
			
			<hr></hr>
			
	<div className={styles.footerText} style={{textAlign: 'center'}}>
	   <p>
	   <a
                            href="https://gaiamod-main.github.io/"
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            <img
                            width="150px"
                            alt="GaiaMod"
                            src={gaiamod}
                            draggable={false}
                        />
							</a>
							</p>
							<p>
							<b>
						<em>
                            <FormattedMessage
                                defaultMessage="Also, check out my first mod of PenguinMod, GaiaMod!"
                                description="Link on the main page to the GaiaMod page"
                                id="pot.projectrender.gaiamod"
                            />
							</em>
							</b>
							</p>						
        </div>
			
        </div>
    </footer>
);

export default Footer;