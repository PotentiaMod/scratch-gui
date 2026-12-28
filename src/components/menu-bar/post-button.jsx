import classNames from 'classnames';
import {FormattedMessage} from 'react-intl';
import PropTypes from 'prop-types';
import React from 'react';
import Button from '../button/button.jsx';

import styles from './post-button.css';

const PostButton = ({
    className,
    onClick
}) => (
    <Button
        className={classNames(
            className,
            styles.shareButton
        )}
        onClick={onClick}
    >
        Share
    </Button>
);

PostButton.propTypes = {
    className: PropTypes.string,
    onClick: PropTypes.func
};

PostButton.defaultProps = {
    onClick: () => {}
};

export default PostButton;
