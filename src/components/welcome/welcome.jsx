import React, { useState } from "react";
import PropTypes from "prop-types";
import { FormattedMessage, injectIntl, intlShape } from "react-intl";
import ReactModal from "react-modal";
import Box from "../box/box.jsx";
import styles from "./welcome.css";
import {APP_NAME} from '../../lib/brand.js';
import CloseButton from "../close-button/close-button.jsx";
import ThemeSelector from "./theme-selector.jsx";
import AccentSelector from "./accent-selector.jsx";
const urlParams = new URLSearchParams(location.search);
const Local = String(window.location.href).startsWith(`http://localhost:`);
const LiveTests = urlParams.has('livetest');

const Welcome = ({intl, isRtl, onContinue}) => {
    const [stepIndex, setStepIndex] = useState(0);
    const [theme, setTheme] = useState(window.scratchGui?.theme?.theme || null);
    const [themeChanged, setThemeChanged] = useState(false);

    const handleNext = () => {
        if (stepIndex === 2) {
            onContinue();
        } else {
            setStepIndex(stepIndex + 1);
        }
    };

    return (
        <div className={styles.containerForEverything}>
            <ReactModal
                isOpen
                className={styles.welcomeContent}
                overlayClassName={styles.welcomeOverlay}
                ariaHideApp={false}
            >
                <Box className={styles.illustration}>
                    <CloseButton size={CloseButton.SIZE_LARGE} onClick={onContinue} className={styles.closeButton} />
                </Box>
                <Box className={styles.body}>
                    {/* Step content */}
                    <Box className={styles.steps}>
                        {stepIndex === 0 && (
                            <div className={styles.step}>
                                <h2>
                                    <FormattedMessage
                                        id="pot.welcome.title"
                                        defaultMessage="Welcome to {potentiaMod}!"
                                        description="Welcome modal title"
                                        values={{
                                            APP_NAME,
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
                                            }}
                                    />
                                </h2>
                                <p>
                                    <FormattedMessage
                                        id="pot.welcome.intro"
                                        defaultMessage="{potentiaMod} is the ultimate block-based programming language with special features and extensions to allow you to make great projects."
                                        description="Welcome modal introduction"
                                        values={{
                                            APP_NAME,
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
                                            }}
                                    />
                                </p>
                                {(LiveTests || Local) && (
                                    <p>
                                        <FormattedMessage
                                            id="pot.welcome.live"
                                            defaultMessage="You're using a live test version of {potentiaMod}! It's experimenting with new features in {potentiaMod}'s lab. Live test extensions may not currently be compatible with the official {potentiaMod} release. Feedback is welcome on {fbLink}."
                                            description="Welcome modal live test message"
                                            values={{
                                            APP_NAME,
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
                                              fbLink: (
                                                <a
												style={{
                                                cursor: 'pointer'
                                            }}
                                              href="https://www.facebook.com/profile.php?id=61596744569245"
                                              target="_blank"
                                              rel="noreferrer"
                                                   >
                                              {'FaceBook'}
                                               </a>
                                               ),
                                            }}
                                        />
                                    </p>
                                )}
                                <p>
                                    <FormattedMessage
                                        id="pot.welcome.alreadyUsed"
                                        defaultMessage="If you've used {potentiaMod} before, you can click the button on the top left to skip this tutorial."
                                        description="Welcome modal already used message"
                                        values={{
                                            APP_NAME,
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
                                            }}
                                    />
                                </p>
                            </div>
                        )}

                        {stepIndex === 1 && (
                            <div className={styles.step}>
                                <h2>
                                    <FormattedMessage
                                        id="pot.welcome.theme.title"
                                        defaultMessage="Choose your theme"
                                        description="Welcome modal theme selection title"
                                    />
                                </h2>
                                <p>
                                    <FormattedMessage
                                        id="pot.welcome.theme.body"
                                        defaultMessage="You can change this later in the Settings menu."
                                        description="Welcome modal theme selection body"
                                    />
                                </p>
                                <ThemeSelector />
                                <AccentSelector />
                            </div>
                        )}

                        {stepIndex === 2 && (
                            <div className={styles.step}>
                                <h2>
                                    <FormattedMessage
                                        id="pot.welcome.help.title"
                                        defaultMessage="Need help?"
                                        description="Welcome modal title"
                                    />
                                </h2>
                                <p>
                                    <FormattedMessage
                                        id="pot.welcome.help"
                                        defaultMessage="Send a feeback to Gaia's {fbPFLink} page and ask her an information about how to use {potentiaMod}."
                                        description="Welcome modal help links"
                                        values={{
                                            APP_NAME,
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
                                              fbPFLink: (
                                                <a
												style={{
                                                cursor: 'pointer'
                                            }}
                                              href="https://www.facebook.com/CrystalMae1990/"
                                              target="_blank"
                                              rel="noreferrer"
                                                   >
                                              {'FaceBook'}
                                               </a>
                                               ),
                                            }}
                                    />
                                </p>
                                <p>
                                    <FormattedMessage
                                        id="pot.welcome.signingOff"
                                        defaultMessage="Signing off! -Potentia"
                                    />
                                </p>
                            </div>
                        )}
                    </Box>

                    <Box className={styles.buttonRow}>
                        <button className={styles.continue} onClick={handleNext}>
                            {stepIndex === 2 ? (
                                <FormattedMessage
                                    id="pot.welcome.ok"
                                    defaultMessage="OK"
                                    description="Text for the button which continues from the welcome dialog"
                                />
                            ) : (
                                <FormattedMessage
                                    id="pot.welcome.next"
                                    defaultMessage="Next"
                                    description="Text for the button which proceeds to the next welcome step"
                                />
                            )}
                        </button>
                    </Box>
                </Box>
            </ReactModal>
        </div>
    );
};

Welcome.propTypes = {
    intl: intlShape.isRequired,
    isRtl: PropTypes.bool,
    onContinue: PropTypes.func.isRequired
};

export default injectIntl(Welcome);
