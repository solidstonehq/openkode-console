import React from 'react';
import classnames from 'classnames';
import { usePagination, DOTS } from './usePagination';
import Link from "next/link";

const Pagination = props => {
const {
	onPageChange,
	totalCount,
	siblingCount = 1,
	currentPage,
	route,
	pageSize,
	className,
	pageQuery
} = props;


const paginationRange = usePagination({
	currentPage,
	totalCount,
	siblingCount,
	pageSize
});

// If there are less than 2 times in pagination range we shall not render the component
if (currentPage === 0 || paginationRange.length < 2) {
	return null;
}


let lastPage = paginationRange[paginationRange.length - 1];
return (
	<ul
	className={classnames('pagination-container', { [className]: className })}
	>
	{/* Left navigation arrow */}
	<li className={`${currentPage === 1 ? 'disabled' : ''}`}
		onClick={() => onPageChange(currentPage - 1)}
	>
		<Link 
			href={{
			pathname: `${route}`,
			query: { page: currentPage - 1,
				...(pageQuery.tag && { 'tag': pageQuery.tag}),
				...(pageQuery.search && { 'search': pageQuery.search })
			},
			}}
		>
			<a className="page-link">
				<i className="elegant-icon arrow_left"></i>
			</a>
		</Link>
	</li>
	{paginationRange.map(pageNumber => {
		
		// If the pageItem is a DOT, render the DOTS unicode character
		if (pageNumber === DOTS) {
			return <li className="pagination-item dots" key={pageNumber} >&#8230;</li>;
		}
		
		// Render our Page Pills
		return (
			<li 
				className={`page-item  ${pageNumber === currentPage ? 'active' : ''}`}  
				onClick={() => onPageChange(pageNumber)}
				key={pageNumber}
			>
				<Link 
					href={{
					pathname: `${route}`,
					query: { page: pageNumber,
						...(pageQuery.tag && { 'tag': pageQuery.tag}),
						...(pageQuery.search && { 'search': pageQuery.search })
					},
					}}
				>
					<a className="page-link">
						{pageNumber}
					</a>
				</Link>
			</li>
		);
	})}

		{/*  Right Navigation arrow */}
		<li className={`${currentPage === lastPage ? 'disabled' : ''}`} 
			onClick={() => onPageChange(currentPage + 1)}
		>
			<Link 
				href={{
					pathname: `${route}`,
					query: { page: currentPage + 1,
						...(pageQuery.tag && { 'tag': pageQuery.tag}),
						...(pageQuery.search && { 'search': pageQuery.search })
					}
				}}
				>
				<a className="page-link">
					<i className="elegant-icon arrow_right"></i>
				</a>
			</Link>
		</li>
	</ul>
);
};

export default Pagination;
