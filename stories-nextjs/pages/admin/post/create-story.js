import React, { useState, useEffect } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import {  uploadImage } from "../../../services/admin";

function CreateStory({postContent, content}) {

	const [value, setValue] = useState(content ?? '');
  	useEffect(() => setValue(content ?? ''), [content]);

	return (
		<>		
			<Editor
				tinymceScriptSrc={'/tinymce/tinymce.min.js'}
				value={value}
				onEditorChange={(newValue, editor) => {
					setValue(newValue)
					postContent(newValue)
				}}
				init={{
				height: 500,
				init_instance_callback : function(editor) {
					content && editor.setContent(content);
				},
				plugins: [
					'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
					'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
					'insertdatetime', 'media', 'table', 'preview', 'help', 'wordcount', 'codesample'
				],
				toolbar: 'undo redo | image code | blocks | ' +
					'bold italic forecolor | alignleft aligncenter ' +
					'alignright alignjustify | bullist numlist outdent indent | ' +
					'removeformat | help',
				images_upload_handler: async blobInfo => {
						return new Promise(async(resolve, reject) => {
							const url = await uploadImage(blobInfo.blob());
							resolve(url);
						});
					},
				codesample_languages: [
						{ text: 'HTML/XML', value: 'markup' },
						{ text: 'JavaScript', value: 'javascript' },
						{ text: 'TypeScript', value: 'typeScript' },
						{ text: 'CSS', value: 'css' },
						{ text: 'PHP', value: 'php' },
						{ text: 'Ruby', value: 'ruby' },
						{ text: 'Python', value: 'python' },
						{ text: 'Java', value: 'java' },
						{ text: 'C', value: 'c' },
						{ text: 'C#', value: 'csharp' },
						{ text: 'C++', value: 'cpp' },
						{ text: 'Rust', value: 'rust' },
						{ text: 'Go', value: 'go' },
						{ text: 'Bash/Shell', value: 'bash' },
						{ text: 'Dart', value: 'dart' },
						{ text: 'Docker', value: 'docker' },
						{ text: 'INI', value: 'ini' },
						{ text: 'JSON', value: 'json' },
						{ text: 'SQL', value: 'plsql' },
						{ text: 'R', value: 'r' },
						{ text: 'Scala', value: 'scala' },
						{ text: 'Typescript', value: 'typescript' },
						{ text: 'YAML', value: 'yaml' },
						{ text: 'Erlang', value: 'erlang' },
						{ text: 'HTTP', value: 'http' },
						{ text: 'Kotlin', value: 'kotlin' },
						{ text: 'Perl', value: 'perl' },
						{ text: 'R', value: 'r' },
						{ text: 'Ruby', value: 'ruby' },
						{ text: 'Swift', value: 'swift' },
						{ text: 'V lang', value: 'v' },
						{ text: 'Vim', value: 'vim' },
						{ text: 'Zig', value: 'zig' }
					],	
				content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:15px }'
				}}
			/>

		</>

	);

}
export default CreateStory;
