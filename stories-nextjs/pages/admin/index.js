import { useRouter } from 'next/router';
import { Loader } from '@mantine/core';
import { useEffect } from "react"

function Admin() {

	const router = useRouter();
	//router.push('/admin/post')

	useEffect(() => {
        router.push('/admin/post')
      }, []);

	return (
		<div className="loader">
			<Loader  size={75}/>
		</div>
	)
   
}
export default Admin;
