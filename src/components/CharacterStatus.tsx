import { MoodSmile, MoodSadDizzy, QuestionMark } from '@/components/Icons';

interface Props {
    status: string;
}

function CharacterStatus({ status }: Props) {
    switch (status) {
        case "Alive":
            return <span className="text-green-500"><MoodSmile/></span>;
        case "Dead":
            return <span className="text-red-500"><MoodSadDizzy/></span>;
        default:
            return <span className="text-gray-400"><QuestionMark/></span>;
    }
}

export default CharacterStatus