import classNames from "classnames";
import PropTypes from "prop-types";
import React from "react";
import { FormattedMessage, defineMessages } from "react-intl";
import { connect } from "react-redux";

import check from '../../lib/assets/icon--success.svg';
import {GUI_MAP, ThemeIcons, GuiOptions, Theme} from '../../lib/themes/index.js';
import {setTheme} from '../../reducers/theme.js';
import {persistTheme} from '../../lib/themes/themePersistance.js';
import {openGuiMenu, guiMenuOpen, closeGuiMenu, closeSettingsMenu} from '../../reducers/menus.js';
import styles from './welcome.css';

const ThemeIcon = ({id}) => (
    <>
        <div
            className={styles.themeSelectorIconOuter}
            style={{
                backgroundColor: GUI_MAP[id].guiColors['ui-primary'] || GUI_MAP['light'].guiColors['ui-primary']
            }}
        >
            {/* Menu Bar with a few "dots/lines" */}
            <div
                className={styles.themeSelectorIconMenubar}
                style={{
                    borderBottom: `1px solid ${GUI_MAP[id].guiColors['menu-bar-bottom-border'] || GUI_MAP[id].guiColors['high-contrast-border'] || 'transparent'}`,
                    backgroundColor:
                        GUI_MAP[id].guiColors['menu-bar-background'] ||
                        GUI_MAP['light'].guiColors['menu-bar-background'],
                    color: GUI_MAP[id].guiColors['menu-bar-foreground'] ||
                        GUI_MAP['light'].guiColors['menu-bar-foreground']
                }}
            >
                <div className={styles.menuDecoration} />
            </div>

            <div className={styles.themeSelectorIconBody}>
                {/* Left Sidebar (Categories) */}
                <div className={styles.themeSelectorIconSidebar}>
                    <div className={`${styles.dot} ${styles.motion}`} />
                    <div className={`${styles.dot} ${styles.looks}`} />
                    <div className={`${styles.dot} ${styles.sounds}`} />
                </div>

                {/* Workspace (The Blocks Area) */}
                <div
                    className={styles.themeSelectorIconFakeBlocks}
                    style={{
                        borderColor: GUI_MAP[id].guiColors['ui-black-transparent'],
                        backgroundColor: GUI_MAP[id].blockColors['workspace'] || '#fff'
                    }}
                >
                    <div className={styles.fakeBlock} style={{backgroundColor: '#ffbf00', width: '80%'}} />
                    <div className={styles.fakeBlock} style={{backgroundColor: '#9966FF', width: '60%'}} />
                </div>

                {/* Right Side (Stage and Sprite Pane) */}
                <div className={styles.themeSelectorIconStage}>
                    <div className={styles.stageWindow} />
                    <div className={styles.spriteGrid} style={{backgroundColor: GUI_MAP[id].guiColors['ui-secondary']}} />
                </div>
            </div>
        </div>
    </>
);


ThemeIcon.propTypes = {
    id: PropTypes.string
};

const GuiMenuItem = ({id, isSelected, onClick}) => (
    <button type="button" className={styles.themeSelectorButton} aria-pressed={isSelected} onClick={onClick}>
        <ThemeIcon id={id} />
        <span className={styles.themeSelectorLabel}>
            <FormattedMessage {...GuiOptions[id]} />
        </span>
    </button>
);

GuiMenuItem.propTypes = {
    id: PropTypes.string,
    isSelected: PropTypes.bool,
    onClick: PropTypes.func
};

const GuiThemeMenu = ({isOpen, isRtl, onChangeTheme, onOpen, theme}) => {
    return (
        <div className={styles.themeSelectorRow}>
            {Object.keys(GuiOptions).map(id => (
                <GuiMenuItem
                    key={id}
                    id={id}
                    isSelected={theme.gui === id}
                    onClick={() => onChangeTheme(theme.set('gui', id))}
                />
            ))}
        </div>
    );
};

GuiThemeMenu.propTypes = {
    theme: PropTypes.instanceOf(Theme),
    isRtl: PropTypes.bool,
    onOpen: PropTypes.func,
    onChangeTheme: PropTypes.func
};

const mapStateToProps = state => ({
    isOpen: guiMenuOpen(state),
    theme: state.scratchGui.theme.theme,
    isRtl: state.locales.isRtl
});

const mapDispatchToProps = dispatch => ({
    onChangeTheme: theme => {
        dispatch(setTheme(theme));
        dispatch(closeSettingsMenu());
        persistTheme(theme);
    },
    onOpen: () => dispatch(openGuiMenu())
});

export default connect(mapStateToProps, mapDispatchToProps)(GuiThemeMenu);
