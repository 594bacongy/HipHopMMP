import { InterviewSectionData } from '@/types';

/**
 * Completed Qualitative Interviews Dataset
 *
 * Contributor: Kellen S. (Group Research Document, pp. 4–7)
 * Four anonymous participants representing three high schools across two states
 * (Massachusetts and New Jersey), responding to a standardized 3-question protocol.
 */
export const interviewSectionData: InterviewSectionData = {
  contributor: 'Kellen S.',
  sectionTitle: 'Interviews & Student Perspectives',
  intro:
    'Through conducting interviews with individuals from 2 different states and experiences, we hoped to better understand how students and the youth experience hip hop in education and how personal background influences their perspectives on learning and self-expression. Through comparison, their responses give an insight into how to recognize similarities and differences in education across different communities.',
  completedSummary:
    'Throughout these interviews, we see common ideas of education feeling more engaging when people feel more connected to their own lives. This connects to hip hop because hip hop frequently revolves around communicating personal experiences, social issues, identity and cultural perspectives, all of which are in the “classic” English class.',
  privacyNote:
    'Not all students had the same experiences or answers, for example, someone else could have experienced hip hop in the classroom where someone could have never been introduced to it.',
  questions: [
    {
      id: 'q1',
      number: 1,
      question:
        'Have you been taught or learned about HipHop in your high school classes?',
      inquiryFocus:
        'Throughout all interviews, no one had ever had this opportunity to see hip hop in school, which shows the lack of representation currently in school systems.',
    },
    {
      id: 'q2',
      number: 2,
      question:
        'What assignments help you feel more engaged and connected in English classes?',
      inquiryFocus:
        'The most common themes in the answers were group work and group interaction.',
    },
    {
      id: 'q3',
      number: 3,
      question:
        'If teachers were to implement short private writing exercises to encourage students to write, would this be beneficial to your learning experience?',
      inquiryFocus:
        'Finally, the last question showed no disagreement with the idea of private writing experiences. In fact, most people preferred it, believing it allowed for deeper student-teacher connection, which we believe is crucial for deepest engagement and learning.',
    },
  ],
  findings: [
    {
      id: 'interview-1',
      participantIdentifier: 'Interview 1',
      schoolLabel: 'Malden High',
      stateLabel: 'Malden MA',
      responses: [
        {
          questionId: 'q1',
          response:
            'I did not take any classes specifically that focused on hip hop literature; although there was an English class at my school about hip hop literature, I had a lot of friends who took it, but I am not sure what was taught. Outside of that, I took a lot of history classes and its effects on American culture, influence in politics and social dynamics, especially since its drive in popularity growth since the 1970s.',
        },
        {
          questionId: 'q2',
          response:
            'I enjoy sharing my opinions in English class, so any assignment that allowed us to write where I would be given a question. Whether that was getting a writing piece and responding to it, or being given a group question and working to solve a problem and give an answer as a solution, those were the most engaging exercises in English class, especially compared to long-form assignments like essays and research.',
        },
        {
          questionId: 'q3',
          response:
            'As I said before, I think that short writing exercises are one of the best ways to create engagement in class; I don’t think anyone should have to share what they are feeling but should be given that opportunity, so privacy is completely optional. My best idea is you give students 5 minutes to write about a question and tell them they can’t stop writing; keep the pen moving until the time is over, getting every thought onto the paper. That forces students to think and create solutions, an excellent writing exercise that can definitely boost engagement in English classes across the United States.',
        },
      ],
      selectedQuotes: [
        'My best idea is you give students 5 minutes to write about a question and tell them they can’t stop writing; keep the pen moving until the time is over, getting every thought onto the paper.',
      ],
      interpretation:
        'That forces students to think and create solutions, an excellent writing exercise that can definitely boost engagement in English classes across the United States.',
    },
    {
      id: 'interview-2',
      participantIdentifier: 'Interview 2',
      schoolLabel: 'South River High (SRHS)',
      stateLabel: 'South River NJ',
      responses: [
        {
          questionId: 'q1',
          response:
            'I was never taught about hip hop in school. There are classes that are available to take if someone were to choose to.',
        },
        {
          questionId: 'q2',
          response:
            'I feel most engaged in English class when working in groups with other students and being able to discuss the assignment we are currently doing or the book. Being able to analyze content with a group makes me feel more comfortable with the subject and with being able to fully understand.',
        },
        {
          questionId: 'q3',
          response:
            "Implementing these private writing assignments would allow me to feel more connected to the teacher and the subject. The fact that it's kept private builds a sort of foundation and trust with the teacher knowing that I can write what I need/feel without fear of exposure.",
        },
      ],
      selectedQuotes: [
        "The fact that it's kept private builds a sort of foundation and trust with the teacher knowing that I can write what I need/feel without fear of exposure.",
      ],
      interpretation:
        'Being able to analyze content with a group makes me feel more comfortable with the subject and with being able to fully understand.',
    },
    {
      id: 'interview-3',
      participantIdentifier: 'Interview 3',
      schoolLabel: 'SRHS',
      stateLabel: 'South River NJ',
      responses: [
        {
          questionId: 'q1',
          response:
            'I also have never been taught or learned about hip hop in school.',
        },
        {
          questionId: 'q2',
          response:
            "I felt most engaged in English class during free write because I can write on anything that I'm currently interested in or feeling and it allows my teacher to learn more about my character without any pressure from the outside class.",
        },
        {
          questionId: 'q3',
          response:
            'I believe this would be helpful in building connections within the classroom because it allows teachers to get a sense of who you are because I dont feel the need to hold back, which gives a look into how your mind works, which is important in understanding your classroom and students.',
        },
      ],
      selectedQuotes: [
        "I felt most engaged in English class during free write because I can write on anything that I'm currently interested in or feeling.",
      ],
      interpretation:
        'It allows teachers to get a sense of who you are because I dont feel the need to hold back, which gives a look into how your mind works, which is important in understanding your classroom and students.',
    },
    {
      id: 'interview-4',
      participantIdentifier: 'Interview 4',
      schoolLabel: 'Barnstable High',
      stateLabel: 'Cape Cod, MA',
      responses: [
        {
          questionId: 'q1',
          response:
            'I did not learn or take any classes that involved hip hop in any classes in high school. I mostly listened to hip hop in my own free time and kept up with events and news through social media and content. Having a very diverse friend group in highschool I was integrated into many cultures, one of which including hip hop.',
        },
        {
          questionId: 'q2',
          response:
            "When analyzing texts that I wasn't interested in, I didn't retain any information; compared to pieces of literature that I did care about, I was able to not only process the information better but actually carry it with me after. So having assignments that were relevant to the culture and generation would help overall engagement and participation. It gives a sort of connection to school that you can't really get from any other subject because of how versatile an English class can be.",
        },
        {
          questionId: 'q3',
          response:
            "Yes. As a person with social anxiety, I always feared getting called on in class to share what I wrote, and so I would write or answer what I thought would be the most shared opinion. I wasn't allowed true reflection and processing which could have been done if my thoughts were kept private but still shared with the teacher. Knowing your work is going to be kept private unless you had the intention of sharing ensures that every student has an answer and an opportunity to really question ideas and think critically.",
        },
      ],
      selectedQuotes: [
        'I always feared getting called on in class to share what I wrote, and so I would write or answer what I thought would be the most shared opinion.',
      ],
      interpretation:
        'Knowing your work is going to be kept private unless you had the intention of sharing ensures that every student has an answer and an opportunity to really question ideas and think critically.',
    },
  ],
  comparativeAnalysis: [
    {
      title: 'Limited direct hip-hop instruction (with elective/history nuances)',
      summary:
        'Throughout all interviews, no one had ever had this opportunity to see hip hop in school, which shows the lack of representation currently in school systems.',
      detail:
        'Hip hop is very prevalent in youth and young adult culture, which allows for this connection that is preferred throughout the interviews.',
    },
    {
      title: 'Engagement tracks cultural relevance and choice',
      summary:
        'The second question asked about what students prefer to do in English class and what would help them be more integrated.',
      detail:
        'The most common themes in the answers were group work and group interaction. This shows how students crave connection and an environment that allows them to be creative.',
    },
    {
      title: 'Distinct learning preferences: collaborative vs. reflective',
      summary:
        'One interviewee feels comfortable expressing themselves in front of others while another prefers to be in private.',
      detail:
        'This emphasizes the need for teachers to know their audience and connect with their students to consider these multiple perspectives and approaches to education.',
    },
    {
      title: 'Unanimous support for short private writing (4 of 4)',
      summary:
        'Finally, the last question showed no disagreement with the idea of private writing experiences.',
      detail:
        "The idea of private writing exercises demonstrates students' discomfort with talking about their ideas out loud, as private writing allows them to reflect, organize their thoughts and develop writing skills without pressure.",
    },
  ],
  limitationsNote:
    'Ultimately, these interviews demonstrate the importance of creating a more inclusive and engaging educational environment worldwide. Other than relying exclusively on traditional teaching methods and a teacher centered approach, teachers should explore different forms of literature and content. Hip hop has the potential to bridge the gap between student’s personal experiences and academic learning, making English class more relatable, meaningful and accessible.',
};
