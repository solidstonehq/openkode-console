import React, { useState } from 'react';
import Head from "next/head";
import HeaderAdmin from "../layout/headerAdmin";
import { AppSideNav } from "./appSideNav";
import {
    AppShell,
    Navbar,
    ScrollArea,
    Header,
    MediaQuery,
    Burger,
    useMantineTheme,
  } from '@mantine/core';

const Layer = ({ children }) => {

	const theme = useMantineTheme();
  	const [opened, setOpened] = useState(false);

    return (
        <>
        	<Head>
                <title>Find best open source project across all platforms</title>
                <meta property="og:title" content="My page title" key="title" />
                <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,700;1,400&family=Noto+Sans+JP:wght@400;500;700;900&display=swap" rel="stylesheet" />
            </Head>
          

            <AppShell
				styles={{
					main: {
					background: theme.colorScheme === 'dark' ? theme.colors.dark[8] : theme.colors.gray[0],
					},
				}}
				navbarOffsetBreakpoint="sm"
				asideOffsetBreakpoint="sm"
				fixed
				navbar={
					<Navbar p="md" hiddenBreakpoint="sm" hidden={!opened} width={{ sm: 100, lg: 180 }}>
					<Navbar.Section grow component={ScrollArea}>
						<AppSideNav />
					</Navbar.Section>
					</Navbar>
				}
				header={
					<Header height={96} p="md">
					<div 
					>
						<MediaQuery largerThan="sm" styles={{ display: 'none' }}>
						<Burger
							opened={opened}
							onClick={() => setOpened((o) => !o)}
							size="sm"
							color={theme.colors.gray[6]}
							mr="xl"
						/>
						</MediaQuery>
						<HeaderAdmin />
					</div>
					</Header>
				}
				>
				{children}
			</AppShell>

        </>
    );
}
export default Layer;
