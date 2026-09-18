import { showNotification } from '@mantine/notifications';
import { Check } from 'tabler-icons-react';

const Notify =  (title, message, autoClose = 3000, color = 'teal', display = true) => showNotification({ title, message, autoClose: autoClose, color: color, icon: display && <Check /> });



export default Notify;