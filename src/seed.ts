import { createUser, saveUserProfile, getUserByEmail, createSkillSwap, getAllUserProfiles } from './store'

export const seedUsers = () => {
    const existingUser = getUserByEmail('sarah.chen@example.com')
    if (existingUser) {
        return
    }

    const users = [
        {
            email: 'sarah.chen@example.com',
            password: 'password123',
            profile: {
                name: 'Sarah Chen',
                skillsToTeach: 'Mathematics, Calculus, Statistics',
                skillsToLearn: 'Spanish, Cooking, Photography',
                availability: 'Monday-Friday: 2pm-8pm\nSaturday: 10am-4pm\nSunday: Closed',
                bio: 'Math enthusiast who loves teaching and learning new languages!'
            }
        },
        {
            email: 'michael.rodriguez@example.com',
            password: 'password123',
            profile: {
                name: 'Michael Rodriguez',
                skillsToTeach: 'Spanish, French, ESL',
                skillsToLearn: 'Web Development, Data Science, Mathematics',
                availability: 'Monday-Thursday: 3pm-9pm\nFriday: 2pm-6pm\nWeekends: 11am-5pm',
                bio: 'Polyglot teacher passionate about languages and tech!'
            }
        },
        {
            email: 'emily.johnson@example.com',
            password: 'password123',
            profile: {
                name: 'Emily Johnson',
                skillsToTeach: 'Physics, Chemistry, Biology',
                skillsToLearn: 'Yoga, Meditation, Creative Writing',
                availability: 'Monday-Wednesday: 4pm-10pm\nThursday-Friday: 5pm-9pm\nSaturday: 9am-1pm',
                bio: 'Science teacher looking to balance work with wellness!'
            }
        },
        {
            email: 'david.kim@example.com',
            password: 'password123',
            profile: {
                name: 'David Kim',
                skillsToTeach: 'Computer Science, Python, Web Development',
                skillsToLearn: 'Guitar, Music Theory, Japanese',
                availability: 'Monday-Friday: 6pm-11pm\nSaturday-Sunday: 1pm-7pm',
                bio: 'Developer by day, aspiring musician by night!'
            }
        },
        {
            email: 'jessica.martinez@example.com',
            password: 'password123',
            profile: {
                name: 'Jessica Martinez',
                skillsToTeach: 'English Literature, Writing, Essay Writing',
                skillsToLearn: 'Graphic Design, Digital Marketing, Photography',
                availability: 'Monday-Thursday: 2pm-8pm\nFriday: 1pm-5pm\nSaturday: 10am-3pm',
                bio: 'Writer exploring the creative side of digital media!'
            }
        },
        {
            email: 'alex.thompson@example.com',
            password: 'password123',
            profile: {
                name: 'Alex Thompson',
                skillsToTeach: 'JavaScript, React, Node.js',
                skillsToLearn: 'Spanish, Cooking, Fitness Training',
                availability: 'Monday-Friday: 7pm-10pm\nWeekends: 10am-6pm',
                bio: 'Full-stack developer wanting to learn life skills!'
            }
        },
        {
            email: 'maria.garcia@example.com',
            password: 'password123',
            profile: {
                name: 'Maria Garcia',
                skillsToTeach: 'Cooking, Baking, Nutrition',
                skillsToLearn: 'Python, Data Analysis, Excel',
                availability: 'Tuesday-Thursday: 2pm-8pm\nSaturday: 9am-3pm',
                bio: 'Chef looking to transition into data science!'
            }
        },
        {
            email: 'james.wilson@example.com',
            password: 'password123',
            profile: {
                name: 'James Wilson',
                skillsToTeach: 'Guitar, Piano, Music Production',
                skillsToLearn: 'Web Development, JavaScript, CSS',
                availability: 'Monday-Wednesday: 1pm-6pm\nFriday: 3pm-8pm',
                bio: 'Musician wanting to build my own website!'
            }
        },
        {
            email: 'sophia.lee@example.com',
            password: 'password123',
            profile: {
                name: 'Sophia Lee',
                skillsToTeach: 'Graphic Design, UI/UX Design, Adobe Creative Suite',
                skillsToLearn: 'JavaScript, React, Frontend Development',
                availability: 'Monday-Friday: 10am-4pm\nWeekends: Flexible',
                bio: 'Designer learning to code to bring my designs to life!'
            }
        },
        {
            email: 'robert.brown@example.com',
            password: 'password123',
            profile: {
                name: 'Robert Brown',
                skillsToTeach: 'Fitness Training, Weightlifting, Nutrition',
                skillsToLearn: 'Python, Machine Learning, Data Science',
                availability: 'Monday-Friday: 5am-9am, 6pm-9pm\nWeekends: 8am-12pm',
                bio: 'Personal trainer interested in AI and data!'
            }
        },
        {
            email: 'lisa.anderson@example.com',
            password: 'password123',
            profile: {
                name: 'Lisa Anderson',
                skillsToTeach: 'Photography, Photo Editing, Lightroom',
                skillsToLearn: 'HTML, CSS, Web Development',
                availability: 'Tuesday-Thursday: 2pm-7pm\nSaturday: 10am-4pm',
                bio: 'Photographer building my portfolio website!'
            }
        },
        {
            email: 'chris.taylor@example.com',
            password: 'password123',
            profile: {
                name: 'Chris Taylor',
                skillsToTeach: 'Java, Spring Boot, Backend Development',
                skillsToLearn: 'Spanish, Portuguese, Travel Planning',
                availability: 'Monday-Thursday: 6pm-10pm\nSunday: 2pm-6pm',
                bio: 'Backend developer planning to travel South America!'
            }
        },
        {
            email: 'amanda.white@example.com',
            password: 'password123',
            profile: {
                name: 'Amanda White',
                skillsToTeach: 'Yoga, Meditation, Mindfulness',
                skillsToLearn: 'JavaScript, Web Development, API Integration',
                availability: 'Monday-Wednesday: 9am-12pm\nFriday: 2pm-5pm',
                bio: 'Yoga instructor creating wellness apps!'
            }
        },
        {
            email: 'daniel.martinez@example.com',
            password: 'password123',
            profile: {
                name: 'Daniel Martinez',
                skillsToTeach: 'Data Science, Python, SQL, Machine Learning',
                skillsToLearn: 'Guitar, Music Theory, Songwriting',
                availability: 'Monday-Friday: 7pm-10pm\nWeekends: Flexible',
                bio: 'Data scientist with a passion for music!'
            }
        },
        {
            email: 'olivia.davis@example.com',
            password: 'password123',
            profile: {
                name: 'Olivia Davis',
                skillsToTeach: 'French, Italian, Language Learning Strategies',
                skillsToLearn: 'React, TypeScript, Frontend Development',
                availability: 'Tuesday-Thursday: 3pm-8pm\nSaturday: 10am-2pm',
                bio: 'Language teacher building language learning apps!'
            }
        }
    ]

    users.forEach(userData => {
        const user = createUser({
            email: userData.email,
            password: userData.password
        })

        saveUserProfile({
            userId: user.id,
            ...userData.profile
        })
    })

    console.log('Seeded 15 sample users for skill swapping')
}

export const seedSkillSwaps = () => {
    const profiles = getAllUserProfiles()
    if (profiles.length < 2) {
        console.log('⚠️ Need at least 2 users to create swaps')
        return
    }

    const findUserByName = (name: string) => {
        return profiles.find(p => p.name === name)
    }

    const createSwap = (teacherName: string, learnerName: string, skill: string, date: string, time: string) => {
        const teacher = findUserByName(teacherName)
        const learner = findUserByName(learnerName)
        if (teacher && learner) {
            createSkillSwap({
                user1Id: teacher.userId,
                user2Id: learner.userId,
                skill,
                date,
                time,
            })
        }
    }

    const swaps = [
        { teacher: 'David Kim', learner: 'Michael Rodriguez', skill: 'Python', date: '2025-12-03', time: '18:00' },
        { teacher: 'Alex Thompson', learner: 'Olivia Davis', skill: 'JavaScript', date: '2025-12-05', time: '19:00' },
        { teacher: 'Chris Taylor', learner: 'Michael Rodriguez', skill: 'Java', date: '2025-12-07', time: '18:30' },
        { teacher: 'Sophia Lee', learner: 'Olivia Davis', skill: 'React', date: '2025-12-10', time: '15:00' },
        { teacher: 'David Kim', learner: 'Olivia Davis', skill: 'Web Development', date: '2025-12-12', time: '19:00' },
        { teacher: 'Alex Thompson', learner: 'Maria Garcia', skill: 'JavaScript', date: '2025-12-04', time: '20:00' },
        { teacher: 'Daniel Martinez', learner: 'Maria Garcia', skill: 'Python', date: '2025-12-08', time: '19:00' },
        { teacher: 'David Kim', learner: 'Sarah Chen', skill: 'Web Development', date: '2025-12-11', time: '18:00' },
        { teacher: 'Alex Thompson', learner: 'James Wilson', skill: 'JavaScript', date: '2025-12-06', time: '19:30' },
        { teacher: 'David Kim', learner: 'James Wilson', skill: 'Web Development', date: '2025-12-09', time: '20:00' },
        { teacher: 'Daniel Martinez', learner: 'David Kim', skill: 'Machine Learning', date: '2025-12-13', time: '18:00' },
        { teacher: 'Sophia Lee', learner: 'Amanda White', skill: 'React', date: '2025-12-14', time: '16:00' },
        { teacher: 'Alex Thompson', learner: 'Robert Brown', skill: 'Node.js', date: '2025-12-15', time: '19:00' },
        { teacher: 'Daniel Martinez', learner: 'Robert Brown', skill: 'Data Science', date: '2025-12-16', time: '18:30' },
        { teacher: 'David Kim', learner: 'Lisa Anderson', skill: 'HTML/CSS', date: '2025-12-17', time: '19:00' },
        { teacher: 'Sophia Lee', learner: 'Lisa Anderson', skill: 'Frontend Development', date: '2025-12-18', time: '15:00' },
        { teacher: 'Alex Thompson', learner: 'Jessica Martinez', skill: 'JavaScript', date: '2025-12-19', time: '20:00' },
        { teacher: 'Michael Rodriguez', learner: 'David Kim', skill: 'Spanish', date: '2025-12-20', time: '19:00' },
        { teacher: 'Maria Garcia', learner: 'Alex Thompson', skill: 'Cooking', date: '2025-12-21', time: '18:00' },
        { teacher: 'James Wilson', learner: 'David Kim', skill: 'Guitar', date: '2025-12-22', time: '20:00' },
        { teacher: 'Robert Brown', learner: 'Daniel Martinez', skill: 'Fitness Training', date: '2025-12-23', time: '18:00' },
        { teacher: 'Amanda White', learner: 'Sophia Lee', skill: 'Yoga', date: '2025-12-24', time: '16:00' },
        { teacher: 'Lisa Anderson', learner: 'David Kim', skill: 'Photography', date: '2025-12-26', time: '19:00' },
        { teacher: 'Olivia Davis', learner: 'Alex Thompson', skill: 'French', date: '2025-12-27', time: '19:30' },
        { teacher: 'Sarah Chen', learner: 'Daniel Martinez', skill: 'Mathematics', date: '2025-12-28', time: '18:00' },
        { teacher: 'Emily Johnson', learner: 'Chris Taylor', skill: 'Physics', date: '2025-12-29', time: '19:00' },
        { teacher: 'Jessica Martinez', learner: 'Sophia Lee', skill: 'Creative Writing', date: '2025-12-30', time: '15:00' },
        { teacher: 'Daniel Martinez', learner: 'Alex Thompson', skill: 'Machine Learning', date: '2025-12-31', time: '18:00' },
        { teacher: 'Chris Taylor', learner: 'Sophia Lee', skill: 'Backend Development', date: '2025-12-25', time: '20:00' },
    ]

    swaps.forEach(swap => {
        createSwap(swap.teacher, swap.learner, swap.skill, swap.date, swap.time)
    })

    console.log(`✅ Seeded ${swaps.length} skill swaps`)
}
