import React from 'react';
import Link from "next/link";
import { AddressBook, BrandTwitter, Article, CalendarEvent, Photo, Folders, FileText , FilePencil, Key, Link as LinkIcon, Phone, User, Users, News, Notes, Settings } from 'tabler-icons-react';
import { ThemeIcon, UnstyledButton, Group, Text } from '@mantine/core';
import { getUserRole } from '../../services/dataService';

function MainLink({ icon, color, label, path }) {
	
	return (
		<UnstyledButton
			sx={(theme) => ({
			display: 'block',
			width: '100%',
			padding: theme.spacing.xs,
			borderRadius: theme.radius.sm,
			color: theme.colorScheme === 'dark' ? theme.colors.dark[0] : theme.black,

			'&:hover': {
				backgroundColor:
				theme.colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0],
			},
			})}
		>
			<Link href={`/admin/${path}`}>
				<Group>
				
					<ThemeIcon color={color} variant="light">
						{icon}
					</ThemeIcon>

					<Text size="sm"> {label}</Text>
										
				</Group>
			</Link>
			
		</UnstyledButton>
	);
}

const data = [
	{ icon: <Notes size={16} />,  label: 'Post', path: 'post'},
	{ icon: <FilePencil size={16} />,  label: 'Author', path: 'author' },
	{ icon: <News size={16} />,  label: 'Page', path: 'page' },
	{ icon: <User size={16} />,  label: 'User', path: 'user' },
	{ icon: <AddressBook size={16} />,  label: 'News', path: 'news' },
	{ icon: <Users size={16} />,  label: 'Subscribers', path: 'subscribers' },
	{ icon: <Phone size={16} />,  label: 'Contact', path: 'contact' },
	{ icon: <Folders size={16} />,  label: 'Project', path: 'project' },
	{ icon: <CalendarEvent size={16} />,  label: 'Events', path: 'events' },
	{ icon: <Photo size={16} />,  label: 'Gallery', path: 'gallery' },
	{ icon: <Article size={16} />,  label: 'Content', path: 'content' },
	{ icon: <BrandTwitter size={16} />,  label: 'Twiiter', path: 'twitter' },
	{ icon: <Settings size={16} />,  label: 'Settings', path: 'settings' },
	{ icon: <FileText size={16} />,  label: 'Script', path: 'script' },
	{ icon: <LinkIcon size={16} />,  label: 'Repo URLs', path: 'repo-url' },
	{ icon: <Key size={16} />,  label: 'Password', path: 'password' },
];

export function AppSideNav() {
	let links;
	const userRole = getUserRole();
	
	if(userRole === 'AUTHOR') {
		links = data.map((link) => {
			if(link.label === 'Post'  || link.label === 'Password'){
				return <MainLink {...link} key={link.label} />
			}
		});
	} else {
		links = data.map((link) => <MainLink {...link} key={link.label} />);
	}

	return <div>{links}</div>;
}