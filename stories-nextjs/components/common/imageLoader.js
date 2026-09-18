import { useState } from 'react';
import { Modal, Text, TextInput, Loader } from '@mantine/core';
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import {  uploadImage } from "../../services/admin";
import { Upload, FileUpload } from 'tabler-icons-react';

const ImageLoader = ({imageUrl, updateCoverImage, type}) => {
    const [opened, setOpened] = useState(false);
	const [showLoder, setShowLoader] = useState(false);
	const [url, setUrl] = useState();

    const uploadImages = async(files) => {
      setShowLoader(true);
	  const url = await uploadImage(files, type);
	  
      updateCoverImage(url);
      setShowLoader(false);
    }

    return (
      <>
		<Modal
		opened={opened}
		onClose={() => setOpened(false)}
		title="Upload cover image"
		size="560px"
		padding="45px"
		>
        
			<Dropzone
				onDrop={(files) => {
					setOpened(false);
					uploadImages(files[0]);

				}}
				accept={IMAGE_MIME_TYPE}
				sx={(theme) => ({
					minHeight: 120,
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					border: 0,
					backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0],

					'&[data-accept]': {
					color: theme.white,
					backgroundColor: theme.colors.blue[6],
					},

					'&[data-reject]': {
					color: theme.white,
					backgroundColor: theme.colors.red[6],
					},
				})}
			>
				<Text align="center">Drop images here</Text>
		
			</Dropzone>

			<div className="d-flex justify-content-between mt-20 mb-20">
				<TextInput label="Image Url (Paste the URL,If you have already uploaded image file)" placeholder="Image Url" defaultValue={url} onChange={(event) => setUrl(event.currentTarget.value)} style={{ width: '90%' }}/>
				<Upload className="slick-list dragging mt-35" size={32} onClick={() => {
					 setOpened(false);
					 updateCoverImage(url);
				}} />
			</div>
        </Modal>
		
        <div className="d-flex justify-content-between mb-20">
			<TextInput label="Cover Image" placeholder="Cover Image" value={imageUrl}  style={{ width: '96%' }}/>
			{!showLoder &&
				<FileUpload className="slick-list dragging mt-35" size={32} onClick={() => setOpened(true)} />
			}

			{showLoder &&
				<Loader className="mt-35" size={30} /> 
			}
      
        </div>
      </>
    );
    
}
export default ImageLoader;
