import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import React from 'react';
import styled from 'styled-components';

const DivStat = styled.div`
	border-radius: 10px;
	padding: 7px;
`;

let StatsSection = ({stats}) => {
	return (
		<DivStat className="nmc-panel">
			<h2>Stats</h2>
			<span><span className="nmc-label">Caught:</span> {stats.caught}/{stats.total - stats.unavailable}</span><br/>
			<span><span className="nmc-label">Unavailable:</span> {stats.unavailable}</span><br/>
			<span><span className="nmc-label">Remaining:</span> {stats.total - stats.unavailable - stats.caught}</span><br/>
			<span><span className="nmc-label">Total:</span> {stats.total}</span><br/>
		</DivStat>
	);
}

const mapStateToProps = (state) => ({
	stats: state.statsReducer,
})

StatsSection = connect(mapStateToProps, null)(StatsSection)

export default StatsSection;

StatsSection.propTypes = {
	stats: PropTypes.object,
};
