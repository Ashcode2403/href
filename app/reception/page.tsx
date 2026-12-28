import type { Metadata } from 'next';
import Invitation from '../Invitation';

export const metadata: Metadata = {
  title: 'Wedding Reception Invitation | Harikrishnan & Reshma',
  description: 'Join Harikrishnan and Reshma for their wedding reception on Sunday, 31 January 2027.',
};

export default function ReceptionPage() {
  return <Invitation receptionOnly />;
}
