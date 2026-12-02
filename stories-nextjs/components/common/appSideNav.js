import React, { useState } from 'react';
import Link from "next/link";
import { useRouter } from 'next/router';
import { AddressBook, BrandTwitter, Article, CalendarEvent, Photo, Folders, FileText , FilePencil, Certificate, ChevronDown, ChevronRight, Key, ListCheck, Link as LinkIcon, Phone, User, Users, News, Notes, Settings } from 'tabler-icons-react';
import { Collapse, ThemeIcon, UnstyledButton, Group, Text } from '@mantine/core';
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

const groups = [
	{
		title: 'Content',
		links: [
			{ icon: <Notes size={16} />,  label: 'Post', path: 'post'},
			{ icon: <FilePencil size={16} />,  label: 'Author', path: 'author' },
			{ icon: <Folders size={16} />,  label: 'Project', path: 'project' },
			{ icon: <Certificate size={16} />,  label: 'License', path: 'license' },
			{ icon: <CalendarEvent size={16} />,  label: 'Events', path: 'events' },
			{ icon: <Article size={16} />,  label: 'Content', path: 'content' },
			{ icon: <Photo size={16} />,  label: 'Gallery', path: 'gallery' },
			{ icon: <LinkIcon size={16} />,  label: 'Repo URLs', path: 'repo-url' },
		]
	},
	{
		title: 'Social',
		links: [
			{ icon: <AddressBook size={16} />,  label: 'Newsletter', path: 'news' },
			{ icon: <Users size={16} />,  label: 'Subscribers', path: 'subscribers' },
			{ icon: <BrandTwitter size={16} />,  label: 'Twitter', path: 'twitter' },
		]
	},
	{
		title: 'Admin',
		links: [
			{ icon: <Phone size={16} />,  label: 'Contact', path: 'contact' },
			{ icon: <User size={16} />,  label: 'User', path: 'user' },
			{ icon: <ListCheck size={16} />,  label: 'Tasks', path: 'tasks' },
		]
	},
	{
		title: 'Site',
		links: [
			{ icon: <News size={16} />,  label: 'Page', path: 'page' },
			{ icon: <Settings size={16} />,  label: 'Settings', path: 'settings' },
			{ icon: <FileText size={16} />,  label: 'Script', path: 'script' },
		]
	},
	{
		title: 'Account',
		links: [
			{ icon: <Key size={16} />,  label: 'Password', path: 'password' },
		]
	},
];

const AUTHOR_LINKS = ['Post', 'Password'];

export function AppSideNav() {
	const router = useRouter();
	const userRole = getUserRole();

	const visibleGroups = groups
		.map((group) => ({
			...group,
			links: userRole === 'AUTHOR' ? group.links.filter((link) => AUTHOR_LINKS.includes(link.label)) : group.links
		}))
		.filter((group) => group.links.length > 0);

	// Only the group holding the current page starts open, so the rest of the menu stays short.
	const [openGroups, setOpenGroups] = useState(() => {
		const open = {};
		visibleGroups.forEach((group) => {
			open[group.title] = group.links.some((link) => router.pathname.startsWith(`/admin/${link.path}`));
		});
		return open;
	});

	const toggle = (title) => setOpenGroups({ ...openGroups, [title]: !openGroups[title] });

	return (
		<div>
			{visibleGroups.map((group) => (
				<div key={group.title} className="mb-10">
					<UnstyledButton onClick={() => toggle(group.title)} style={{ width: '100%' }}>
						<Group position="apart" className="p-10">
							<Text size="xs" weight={700} color="dimmed" transform="uppercase">
								{group.title}
							</Text>
							{openGroups[group.title] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
						</Group>
					</UnstyledButton>
					<Collapse in={!!openGroups[group.title]}>
						{group.links.map((link) => <MainLink {...link} key={link.label} />)}
					</Collapse>
				</div>
			))}
		</div>
	);
}
