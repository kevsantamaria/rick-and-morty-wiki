import { IconMoodSmile, IconMoodSadDizzy, IconQuestionMark } from '@tabler/icons-react';

interface Props {
    status: string;
}

function CharacterStatus({ status }: Props) {
    switch (status) {
        case "Alive":
            return <span className="text-green-500"><IconMoodSmile/></span>;
        case "Dead":
            return <span className="text-red-500"><IconMoodSadDizzy/></span>;
        default:
            return <span className="text-gray-400"><IconQuestionMark/></span>;
    }
}

export default CharacterStatus