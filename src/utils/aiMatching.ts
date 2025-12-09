import { UserProfile } from '../types'

export interface MatchScore {
    userId: number
    score: number
    reasons: string[]
    swapPotential: string[] // Skills that can be swapped
}

export const calculateMatchScore = (
    myProfile: UserProfile,
    otherProfile: UserProfile
): MatchScore => {
    let score = 0
    const reasons: string[] = []
    const swapPotential: string[] = []

    const extractSkills = (skillString: string): string[] => {
        return skillString.split(',').map(s => s.trim().toLowerCase()).filter(s => s.length > 0)
    }

    const myTeachList = extractSkills(myProfile.skillsToTeach)
    const myLearnList = extractSkills(myProfile.skillsToLearn)
    const theirTeachList = extractSkills(otherProfile.skillsToTeach)
    const theirLearnList = extractSkills(otherProfile.skillsToLearn)

    myTeachList.forEach(skill => {
        if (theirLearnList.some(learnSkill => learnSkill.includes(skill) || skill.includes(learnSkill))) {
            score += 30
            swapPotential.push(`You teach: ${skill}`)
            if (!reasons.some(r => r.includes('teach'))) {
                reasons.push(`You can teach them: ${skill}`)
            }
        }
    })

    theirTeachList.forEach(skill => {
        if (myLearnList.some(learnSkill => learnSkill.includes(skill) || skill.includes(learnSkill))) {
            score += 30
            swapPotential.push(`They teach: ${skill}`)
            if (!reasons.some(r => r.includes('they can teach'))) {
                reasons.push(`They can teach you: ${skill}`)
            }
        }
    })

    // Bonus for perfect matches (exact skill name match)
    myTeachList.forEach(skill => {
        if (theirLearnList.includes(skill)) {
            score += 20
        }
    })

    theirTeachList.forEach(skill => {
        if (myLearnList.includes(skill)) {
            score += 20
        }
    })

    // Bonus for multiple swap opportunities
    if (swapPotential.length > 1) {
        score += 15
        reasons.push('Multiple skill swap opportunities!')
    }

    // Normalize score to 0-100
    score = Math.min(100, score)

    return {
        userId: otherProfile.userId,
        score,
        reasons: reasons.slice(0, 3), // Limit to top 3 reasons
        swapPotential: swapPotential.slice(0, 3)
    }
}

export const getTopMatches = (
    myProfile: UserProfile,
    allProfiles: UserProfile[],
    limit: number = 5
): MatchScore[] => {

    const otherProfiles = allProfiles.filter(p => p.userId !== myProfile.userId)

    const matches = otherProfiles.map(profile =>
        calculateMatchScore(myProfile, profile)
    )

    return matches
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .filter(match => match.score > 0) // Only return matches with score > 0
}
