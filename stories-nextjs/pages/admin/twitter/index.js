import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text, Table, Image } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { getTweets } from "../../../services/admin";
import { useRouter } from 'next/router';

function Twitter() {
	const router = useRouter();
	const [tweats, setTweats] = useState([]);
	const [skip, setSkip] = useState(0);
	const limit = 10;
	const [nextBatchAvail, setNextBatchAvail] = useState(false);

	const load = async(from) => {
		const data = await getTweets(from, limit);
		setTweats(data.items || []);
		setNextBatchAvail(!!data.nextBatchAvailable);
	};

	useEffect(() => {
		load(0);
	}, []);

	const increment = async() => {
		setSkip(skip + limit);
		await load(skip + limit);
	};

	const decrement = async() => {
		setSkip(skip - limit);
		await load(skip - limit);
	};

	const createTweat = (tweat) => {
		router.push({
			pathname: `/admin/twitter/${tweat ? tweat.id : 'create'}`
		})
	};

    return (
        <>
        	<Layer>
				<Container
					style={{ margin: 30, marginLeft: 250 }}
					sx={(theme) => ({
						backgroundColor: theme.colors.gray[0]
				})}>

					<div className="d-flex justify-content-between">
						<div className = "d-flex align-items-center">
							<Button disabled={skip === 0} variant="outline" onClick={decrement} leftIcon={<ChevronLeft size={14} />}>
								Previous
							</Button>
						</div>
						<div>
							<Button disabled={!nextBatchAvail} variant="outline" onClick={increment} rightIcon={<ChevronRight size={14} />}>
								Next
							</Button>
						</div>
					</div>
					<br></br>

					<div className="d-flex justify-content-between">
						<div className = "d-flex align-items-center">
							<Text
								className="p-10"
								component="span"
								align="center"
								variant="gradient"
								gradient={{ from: 'indigo', to: 'cyan', deg: 45 }}
								size="xl"
								weight={700}
								style={{ fontFamily: 'Greycliff CF, sans-serif' }}
							>
								Tweet
							</Text>
						</div>
						<div>
							<Button 
								onClick = {() => createTweat()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Tweet
							</Button>
						</div>
					</div>

					<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
						<div className="post-block-list post-module-2">
							<Table>
								<thead>
									<tr>
										<th>Tweat</th>
										<th>PublishOn</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
                                {tweats.length === 0 &&
                                    <Text
                                    className="p-10"
                                    component="span"
                                    align="center"
                                    variant="gradient"
                                    gradient={{ from: '#adb5bd', to: '#868e96', deg: 45 }}
                                    size="xl"
                                    weight={700}
                                    style={{ fontFamily: 'Greycliff CF, sans-serif' }}
                                >
                                    No twitter to display
                                </Text>
                                }
								{tweats && tweats.map((tweat) => (
									<tr key={tweat.id}>
									<td>{tweat.content}</td>
									<td>{tweat.publishedAt}</td>
									<td>
									<a href="javascript:void(0);" onClick = {() => createTweat(tweat)}>
											<Image src="/assets/imgs/icons/edit.png" width={32} height={32}/>
									</a>	
									</td>	
									</tr>
								))}
							  </tbody>	
							</Table>
						</div>
					</div>
				</Container>
    		</Layer>
    	</>
    );
}
export default Twitter;
