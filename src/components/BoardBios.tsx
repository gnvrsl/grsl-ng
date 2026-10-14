import Container from "@mui/material/Container";
import Footer from "./Footer";
import Box from "@mui/material/Box";
import BoardMemberBio from "./BoardMemberBio";
import martin from '../assets/about/martin.jpg';
import steve from '../assets/about/steve.jpg';
import rebeca from '../assets/about/rebeca.jpg';
import traci from '../assets/about/traci.png';
import becca from '../assets/about/becca.jpg';
import heather from '../assets/about/heather.jpg';
import owen from '../assets/about/owen.jpg';
import ScrollToTop from "./ScrollToTop";

const boardBios = {
  martin: `Martin Costello is President of the Gainesville Regional Soccer League (GRSL) Board of Directors. Martin has participated in the league since 2016 beginning as a player with the team Starting Reserves before joining Risky Business FC. Now team Captain for Risky Business FC,  Martin has served on the GRSL Board of Directors since 2019 with his first term as Disciplinary Chair. Professionally, Martin is an Engineer with Foghorn Consulting, Inc. Prior to his engineering role, Martin was a Project Manager and Florida Ecological Lead with Normandeau Associates, Inc. Martin is an experienced race director and event coordinator, involved in directed running and triathlon races as well as coordinating race site logistics for large scale triathlons. In addition to soccer, Martin enjoys triathlon, playing waterpolo, and exploring the great outdoors—including additional volunteering with efforts to conserve local habitats and wildlife.
`,
  steve: `Steve Moore is vice president of the Gainesville Regional Soccer League (GRSL) Board of Directors. Steve has participated in the league since 1986 beginning as a player with the team Comets. He was captain of Cristal and played with Sodbusters and then Bollocks FC. He has been the captain of Bollocks FC (with much help from the Bollocks family) since 1998. Steve has served on the GRSL Board and helped with league operations since 2002. Professionally, Steve is an IT Specialist with VHA working in TeleHealth. Prior to his current role, Steve was a software engineer for Phoneomena, Inc., a systems programmer/GIS specialist  in UF SFRC, and a math instructor at SFCC. In addition to soccer, Steve enjoys mountain biking, playing basketball, surfing, snowboarding, canoeing, kayaking, and exploring the great outdoors.
`,
  mary: `Mary Butterworth joined GRSL in 2018 as a player with Nations United. She became the league secretary in 2021, and maintains all GRSL reference materials including player waivers and meeting minutes, creates the quarterly newsletter, organizes league events/parties, and helps with recruiting and marketing. Mary has been playing soccer since she was eleven years old, and has participated in many co-recreational adult leagues throughout New York City, Virginia, North Carolina, and South Carolina before moving to Gainesville in 2017 and finding GRSL! Mary works in background investigations and in her free time, enjoys tennis and running.`,
  rebeca: `Rebeca joined the league as a player in team Nations United. As soon as she became involved, she decided to have a more active role within the league and became the Treasurer in 2019. Rebeca has over 15 years of experience in Accounting. As a Partner in the Accounting and Controllership Services department at James Moore & Co, CPAs, Rebeca has served a multitude of clients in Alachua and neighboring counties. Her experience spans across multiple industries such as non-profit, healthcare, construction, among others. As our Treasurer, Rebeca has been key in the implementation of a new system for referee payments, she develops the organization’s budget, and she ensures the overall financial health of the league. 
`,
  isaiah: `Isaiah joined GRSL as a player with Crash FC in 2015. He then went on to captain the last year for Crash in 2019. Isaiah joined the board in 2021 to help GRSL grow a social media presence and work on getting an entirely new website for the league. Isaiah currently works as a sales director for a hospice company called Vitas. In his spare time, Isaiah spends time with family and friends, travels and watches sports. 
`,
  traci: `Traci has been a participant in GRSL since 2019 when she joined No Idea FC.  In 2023 she became co-captain of the team. 

Traci started volunteering with the disciplinary committee in early 2024 and later that year was elected to the Board as Disciplinary Chair.  With an over 20-year career in Human Resources her professional experience lends well to her role with the league.     

When she’s not reading the rule book, she spends her time doing CrossFit and supporting Liverpool.  YNWA!`,
  becca: `Becca has been a participant in the GRSL since 2021. She joined as a player for Mondial FC and later moved up to captaining the team. She was elected to the board in 2023 and is the Team and Player Relations member; she connects with new players and captains, helps onboard those in new leadership roles, and runs the biannual recruitment scrimmage.
Becca joined the league looking to play soccer and meet new people, and along the way found a community of like minded individuals who are not only passionate about soccer, but about inclusiveness, respect, and diversity. In her free time, Becca fosters cats through the Humane Society and listens to true crime podcasts.
`,
  owen: `Owen has an all-encompassing addiction for soccer.
The banks of Pennsylvania's Susquehanna River raised Owen in a soccer desert. The nearest semi-professional club played over an hour away in the Keystone capital, the Harrisburg Heat. The desert formed a never-quenched thirst for soccer.
Through FIFA 14 and NBC's EPL TV deal, he discovered Pochettino's Spurs. Unfortunately, he never looked back. His  third monitor at work probably has a soccer match running.
Having both coached and played soccer, he tortures his loved ones with his internal soccer-obsessed monologue.
The GRSL has provided him a community to highlight, cherish and foster in these frantic times. He does his best to return the favor.

Favorite Media right now: The Boondocks, The Wire, Hacks, Project Hail Mary, Todos Los Dias Todo El Dia, FKA Twigs
 
All Time Fav Match:
Miracle in the Meadowlands 2, Chelsa vs Tottenham (Ange - Nov '23)`,
 heather: `Heather joined GRSL in 2009, originally playing in the former Women’s League. The following year, she joined No Idea, and in 2012 she became the team captain—a role she proudly held until this fall. She recently stepped away from the captain position to take on a new challenge as GRSL Secretary, where she hopes to help strengthen the league’s organization, communication, and overall efficiency.

Heather brings years of leadership and board experience to the role. She has served with local nonprofit youth sports organizations through her son’s soccer and lacrosse teams and has more than 10 years of experience serving on Boards of Directors at the local, state, and national levels with the Gainesville-Alachua County Association of REALTORS®️ (GACAR), Florida Realtors®️, and the National Association of REALTORS®️ (NAR).

She hopes to use that experience to improve communication between GRSL members and the Board, streamline processes, and help the league continue to grow and move forward.

When she’s not doing something soccer-related, you’ll most likely find Heather on the golf course or traveling and exploring somewhere new.`
}

export default function BoardBios() {
  return (
    <>
      <ScrollToTop />
      <Container
      sx={{
        pt: { xs: 10, sm: 14 },
        pb: { xs: 8, sm: 12 },
      }}
    >
      <Box sx={{typography: 'h3', color: 'primary.main'}}>GRSL Board of Directors</Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <BoardMemberBio name="Martin Costello" role="President" imageSrc={martin} bio={boardBios.martin} />
        <BoardMemberBio name="Steve Moore" role="Vice President" imageSrc={steve} bio={boardBios.steve} />
        <BoardMemberBio name="Rebeca Denahan" role="Treasurer" imageSrc={rebeca} bio={boardBios.rebeca} /> 
        <BoardMemberBio name="Becca Antelis" role="Team and Player Relations" imageSrc={becca} bio={boardBios.becca} />
        <BoardMemberBio name="Traci Ball" role="Disciplinary Chair" imageSrc={traci} bio={boardBios.traci} />
        <BoardMemberBio name="Heather Swanson" role="Secretary" imageSrc={heather} bio={boardBios.heather} />
        <BoardMemberBio name="Owen Leason" role="Marketing & Communications" imageSrc={owen} bio={boardBios.owen} />
      </Box>
    </Container>
    <Footer />
  </>
  )
}