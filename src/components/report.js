import { authFetch } from "../../firebase/authFetch";
import { Alert } from 'react-native';





const REASONS = [
    { label: 'Inappropriate content', value: 'inappropriate' },
    { label: 'Spam', value: 'spam' },
    { label: 'Harassment', value: 'harassment' },
    { label: 'Fake profile', value: 'fake' },

];




const sendReport = async ({ targetType, targetId, reason, reportedUserId }) => {

    try {
        const res = await authFetch('/reports', {
            method: 'POST',
            body: JSON.stringify({ targetType, targetId, reason }),
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                targetType,
                targetId,
                reportedUser_id: reportedUserId,
                reason,
            }),



        });
        const data = await res.json().catch(() => ({}))
        Alert.alert(res.ok ? 'Thanks' : 'Error', data.message || 'Something went wrong.');
    } catch (e) {
        console.log('report error:', e);
        Alert.alert('Error', 'Network problem. Try again.');

    }


};

const handleReport = async ({ targetType, targetId, reportedUserId }) => {
    Alert.alert('Report', 'Why are you reporting this?', [
        ...REASONS.map((r) => ({
            text: r.label,
            onPress: () => sendReport({ targetType, targetId, reason: r.value, reportedUserId, }),
        })),
        { text: 'Cancel', style: 'cancel' }
    ]

    )
}

export { sendReport, REASONS, handleReport };












