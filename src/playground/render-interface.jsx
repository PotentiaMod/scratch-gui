/**
 * Copyright (C) 2021 Thomas Weber
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import {connect} from 'react-redux';
import {compose} from 'redux';
import {FormattedMessage, defineMessages, injectIntl, intlShape} from 'react-intl';
import {getIsLoading} from '../reducers/project-state.js';
import AppStateHOC from '../lib/app-state-hoc.jsx';
import ErrorBoundaryHOC from '../lib/error-boundary-hoc.jsx';
import TWProjectMetaFetcherHOC from '../lib/tw-project-meta-fetcher-hoc.jsx';
import TWStateManagerHOC from '../lib/tw-state-manager-hoc.jsx';
import SBFileUploaderHOC from '../lib/sb-file-uploader-hoc.jsx';
import TWPackagerIntegrationHOC from '../lib/tw-packager-integration-hoc.jsx';
import SettingsStore from '../addons/settings-store-singleton';
import '../lib/tw-fix-history-api';
import GUI from './render-gui.jsx';
import MenuBar from '../components/menu-bar/menu-bar.jsx';
import ProjectInput from '../components/tw-project-input/project-input.jsx';
import FeaturedProjects from '../components/tw-featured-projects/featured-projects.jsx';
import Description from '../components/tw-description/description.jsx';
import BrowserModal from '../components/browser-modal/browser-modal.jsx';
import CloudVariableBadge from '../containers/tw-cloud-variable-badge.jsx';
import TWWindchimeSubmitter from '../containers/tw-windchime-submitter.jsx';
import {isBrowserSupported} from '../lib/tw-environment-support-prober';
import AddonChannels from '../addons/channels';
import {loadServiceWorker} from './load-service-worker';
import runAddons from '../addons/entry';
import InvalidEmbed from '../components/tw-invalid-embed/invalid-embed.jsx';
import {APP_NAME, MOTTO, SLOGAN} from '../lib/brand.js';
import { setPreference } from '../reducers/preferences.js';
import {removeScratch} from '../lib/removeScratch.js';
import {startAllMods} from '../lib/modRuntime.js';
import ExampleProjects from '../components/tw-example-projects/example-projects.jsx';
import {startCustomName} from '../lib/customName.js';

import styles from './interface.css';
import Swal from 'sweetalert2';
import Footer from '../components/potentia-footer/footer.jsx';

//const isInvalidEmbed = window.parent !== window;
const isEmbedded = window.parent !== window;
const isEditor = window.location.pathname.includes('editor');

const isInvalidEmbed = false

const urlParams = new URLSearchParams(location.search);
const Local = String(window.location.href).startsWith(`http://localhost:`);
const LiveTests = urlParams.has('livetest');
const Secrets = urlParams.has('allpowerscombined');

const Toast = Swal.mixin({
    toast: true,
    position: 'bottom-start',
    iconColor: 'indigo',
	draggable: false,
    customClass: {
      popup: 'colored-toast',
    },
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true,
});

Toast.fire({
    icon: 'success',
    title: 'PotentiaMod is loading...'
})

const handleClickAddonSettings = addonId => {
    // addonId might be a string of the addon to focus on, undefined, or an event (treat like undefined)
    const path = process.env.ROUTING_STYLE === 'wildcard' ? 'addons' : 'addons';
    const url = `${process.env.ROOT}${path}${typeof addonId === 'string' ? `#${addonId}` : ''}`;
    window.open(url);
};

const messages = defineMessages({
    defaultTitle: {
        defaultMessage: 'Scratch, Supercharged',
        description: 'Title of homepage',
        id: 'tw.guiDefaultTitle'
    }
});

const WrappedMenuBar = compose(
    SBFileUploaderHOC,
    TWPackagerIntegrationHOC
)(MenuBar);

if (AddonChannels.reloadChannel) {
    AddonChannels.reloadChannel.addEventListener('message', () => {
        location.reload();
    });
}

if (AddonChannels.changeChannel) {
    AddonChannels.changeChannel.addEventListener('message', e => {
        SettingsStore.setStoreWithVersionCheck(e.data);
    });
}

runAddons();
class Interface extends React.Component {
    constructor (props) {
        super(props);
        this.handleUpdateProjectTitle = this.handleUpdateProjectTitle.bind(this);
    }
	
	
    componentDidUpdate (prevProps) {
        if (prevProps.isLoading && !this.props.isLoading) {
            loadServiceWorker();
        }
    }
	
componentDidMount () {
	this.cleanupCustomName = startCustomName();
	
	// Automatically start custom mods outside embeds.
    if (
        !isEmbedded &&
        !window.location.pathname.includes('/embed')
    ) {
        startAllMods().catch(error => {
            console.error('[PotentiaMod] Failed to start custom mods:', error);
        });
    }
	
	
    if (localStorage.getItem('potentiamod:removeScratch') === 'true') {
        this.cleanupScratchRemoval = removeScratch();
    }
}
    componentDidUpdate (prevProps) {
    if (prevProps.isLoading && !this.props.isLoading) {
        loadServiceWorker();
    }
}
    
    componentWillUnmount () {

    if (this.cleanupScratchRemoval) {
        this.cleanupScratchRemoval();
    }
	
	 if (this.cleanupCustomName) {
        this.cleanupCustomName();
    }
}
	
    handleUpdateProjectTitle (title, isDefault) {
        if (isDefault || !title) {
            document.title = `${APP_NAME} - ${MOTTO}`;
        } else {
            document.title = `${title} - ${APP_NAME}`;
        }
    }
    render () {
		if (isInvalidEmbed) {
            return <InvalidEmbed />;
        }

        const {
            /* eslint-disable no-unused-vars */
            intl,
            hasCloudVariables,
            description,
            isFullScreen,
            isLoading,
            isPlayerOnly,
            isRtl,
            projectId,
			preferences,
            /* eslint-enable no-unused-vars */
            ...props
        } = this.props;
        const isHomepage = isPlayerOnly && !isFullScreen;
        const isEditor = !isPlayerOnly;
        return (
            <div
                className={classNames(styles.container, {
                    [styles.playerOnly]: isHomepage,
                    [styles.editor]: isEditor
                })}
                dir={isRtl ? 'rtl' : 'ltr'}
            >
                <TWWindchimeSubmitter />
                {isHomepage ? (
                    <div className={styles.menu}>
                        <WrappedMenuBar
                            canChangeLanguage
                            canManageFiles
                            canChangeTheme
                            enableSeeInside
                            onClickAddonSettings={handleClickAddonSettings}
                        />
                    </div>
                ) : null}
                <div
                    className={styles.center}
                    style={isPlayerOnly ? ({
                        // + 2 accounts for 1px border on each side of the stage
                        width: `${Math.max(480, props.customStageSize.width) + 2}px`
                    }) : null}
                >
                    <GUI
                        onClickAddonSettings={handleClickAddonSettings}
                        onUpdateProjectTitle={this.handleUpdateProjectTitle}
                        backpackVisible
                        backpackHost="_local_"
                        {...props}
                    />
                    {isHomepage ? (
                        <React.Fragment>
                            {isBrowserSupported() ? null : (
                                <BrowserModal isRtl={isRtl} />
                            )}
                            <div className={styles.section}>
                                <ProjectInput />
                            </div>
							{/*(LiveTests || Local) && (
                                <div className={styles.newInfobox, styles.newUpdate}>
                                    <p>
                                {`You're using a development version of ${APP_NAME}. Please don't use test extensions for your projects. I'm dead serious!`}
								</p>
								<p>
                                <a href="https://potentiamod.github.io/">{'Click here to visit the normal version.'}</a>
                            </p>
                                </div>
                            )*/}
                            {hasCloudVariables && projectId !== '0' && (
                                <div className={styles.section}>
                                    <CloudVariableBadge />
                                </div>
                            )}
                            {description.instructions || description.credits ? (
                                <div className={styles.section}>
                                    <Description
                                        instructions={description.instructions}
                                        credits={description.credits}
                                        projectId={projectId}
                                    />
                                </div>
                            ) : null}
                            <div className={styles.section}>
                                <p>
                                    <FormattedMessage
                                        // eslint-disable-next-line max-len
                                        defaultMessage="{potentiaMod} is a supercharged mod of {turboWarp} that adds powerful new features in extensions and anything. {turboWarp} is a {scratch} mod that compiles projects to JavaScript to make them run really fast. Try it out by {editor}"
                                        description="Description of PotentiaMod on the homepage"
                                        id="tw.home.description"
                                        values={{
                                            APP_NAME,
											editor: (
                                                <a
												style={{
                                                color: '#00AAFF',
                                                cursor: 'pointer'
                                            }}
                                              href="/editor.html"
                                              target="_self"
                                              rel="noreferrer"
                                                   >
                                              {'entering the editor'}
                                               </a>
                                               ),
											potentiaMod: (
                                                <a
												style={{
                                                color: '#4900D1',
                                                cursor: 'pointer'
                                            }}
                                              href="https://potentiamod.github.io/"
                                              target="_blank"
                                              rel="noreferrer"
                                                   >
                                              {'PotentiaMod'}
                                               </a>
                                               ),
										turboWarp: (
                                                <a
												style={{
                                                color: '#FF4C4C',
                                                cursor: 'pointer'
                                            }}
                                                href="https://turbowarp.org/"
                                              target="_blank"
                                              rel="noreferrer"
                                                   >
                                              {'TurboWarp'}
                                               </a>
                                               ),
										scratch: (
                                                <a
												style={{
                                                color: '#FCA919',
                                                cursor: 'pointer'
                                            }}
                                                href="https://scratch.mit.edu/"
                                              target="_blank"
                                              rel="noreferrer"
                                                   >
                                              {'Scratch'}
                                               </a>
                                               ),
                                            }}
                                    />
									{localStorage.getItem('potentiamod:removeScratch') !== 'true' &&
            ', inputting a Scratch project ID or URL above or choosing either a featured or an example project below'}.</p>
                            </div>
							
							{localStorage.getItem('potentiamod:removeScratch') !== 'true' &&

							 <div className={styles.section}>
                                <FeaturedProjects studio={localStorage.getItem("potentiamod:studioview") || "51729513"} />
								<hr></hr>
								<ExampleProjects />
                            </div>
							
							}
														
                        </React.Fragment>
                    ) : null}
                </div>
                {isHomepage && <Footer />}
            </div>
        );
    }
}

Interface.propTypes = {
    intl: intlShape,
    hasCloudVariables: PropTypes.bool,
    customStageSize: PropTypes.shape({
        width: PropTypes.number,
        height: PropTypes.number
    }),
    description: PropTypes.shape({
        credits: PropTypes.string,
        instructions: PropTypes.string
    }),
    isFullScreen: PropTypes.bool,
    isLoading: PropTypes.bool,
    isPlayerOnly: PropTypes.bool,
    isRtl: PropTypes.bool,
    projectId: PropTypes.string,
	preferences: PropTypes.object
};

const mapStateToProps = state => ({
    hasCloudVariables: state.scratchGui.tw.hasCloudVariables,
    customStageSize: state.scratchGui.customStageSize,
    description: state.scratchGui.tw.description,
    isFullScreen: state.scratchGui.mode.isFullScreen,
    isLoading: getIsLoading(state.scratchGui.projectState.loadingState),
    isPlayerOnly: state.scratchGui.mode.isPlayerOnly,
    isRtl: state.locales.isRtl,
    projectId: state.scratchGui.projectState.projectId,
	preferences: state.scratchGui.preferences
});

const mapDispatchToProps = () => ({});

const ConnectedInterface = injectIntl(connect(
    mapStateToProps,
    mapDispatchToProps
)(Interface));

const WrappedInterface = compose(
    AppStateHOC,
    ErrorBoundaryHOC('TW Interface'),
    TWProjectMetaFetcherHOC,
    TWStateManagerHOC,
    TWPackagerIntegrationHOC
)(ConnectedInterface);

export default WrappedInterface;