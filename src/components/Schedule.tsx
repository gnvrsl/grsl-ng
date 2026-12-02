import * as React from 'react';
import { LeagueData, Game, FieldLining } from '../GrslData';
import {
  Box,
  Container,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent
} from '@mui/material';
import { useState, useEffect, useLayoutEffect, useRef, useMemo } from 'react';
import GameLine from './GameLine';
import LiningLine from './LiningLine';
import Footer from './Footer';
import { useLoaderData } from 'react-router-dom';


const INITIAL_BEFORE = 4;
const INITIAL_AFTER = 8;
const PAGE = 8;

type DayGroup = { key: string, date: Date, items: (Game | FieldLining)[] };

const dateKey = (d: Date) => d.toISOString().substring(0, 10);
const formatDate = (d: Date) =>
  d.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });

export default function Schedule() {
  const grslData = useLoaderData() as LeagueData;
  const [division, setDivision] = useState('');
  const [year, setYear] = useState("All");
  const [team, setTeam] = useState('');
  const [before, setBefore] = useState(INITIAL_BEFORE);
  const [after, setAfter] = useState(INITIAL_AFTER);
  const anchorRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const ready = useRef(false);

  const groups = useMemo(() => {
    let games: Game[] = Object.values(grslData.seasons)
      .filter(s => year == "All" || s.end.getFullYear().toString() == year)
      .flatMap(s => s.games);
    let lining: FieldLining[] = grslData.fieldLining.filter(
      fl => year == "All" || fl.date.getFullYear().toString() == year);

    if (division) {
      games = games.filter(g => g.division == division);
    }
    if (team) {
      const teamId = parseInt(team);
      games = games.filter(g => g.homeTeam._id == teamId || g.awayTeam._id == teamId);
      lining = lining.filter(l => l.team1._id == teamId || l.team2?._id == teamId);
    }

    const items: (Game | FieldLining)[] = [...games, ...lining];
    items.sort((i1, i2) => i1.date < i2.date ? -1 : 1);
    const byKey = new Map<string, DayGroup>();
    items.forEach(i => {
      const key = dateKey(i.date);
      if (!byKey.has(key)) {
        byKey.set(key, { key, date: i.date, items: [] });
      }
      byKey.get(key)!.items.push(i);
    });
    return [...byKey.values()];
  }, [grslData, year, division, team]);

  // Focus on the first day of the current week (weeks start on Sunday) or later
  const anchor = useMemo(() => {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    weekStart.setHours(0, 0, 0, 0);
    const idx = groups.findIndex(g => g.date >= weekStart);
    return idx < 0 ? Math.max(groups.length - 1, 0) : idx;
  }, [groups]);

  const teamOptions = useMemo(() => {
    const teams = Object.values(grslData.seasons)
      .filter(s => year == "All" || s.end.getFullYear().toString() == year)
      .flatMap(s => s.games)
      .flatMap(g => [g.homeTeam, g.awayTeam]);
    const opts = [...new Map(teams.map(t => [t._id, t])).values()];
    opts.sort((t1, t2) => t1.name < t2.name ? -1 : 1);
    return opts;
  }, [grslData, year]);

  // Reset the window and re-focus the current week whenever the filters change
  useLayoutEffect(() => {
    ready.current = false;
    setBefore(INITIAL_BEFORE);
    setAfter(INITIAL_AFTER);
    anchorRef.current?.scrollIntoView({ block: 'start' });
    const t = setTimeout(() => { ready.current = true; }, 100);
    return () => clearTimeout(t);
  }, [groups]);

  useEffect(() => {
    const observe = (el: HTMLElement | null, onHit: () => void) => {
      if (!el) return null;
      const obs = new IntersectionObserver(entries => {
        if (ready.current && entries.some(e => e.isIntersecting)) onHit();
      }, { rootMargin: '400px' });
      obs.observe(el);
      return obs;
    };
    const top = observe(topRef.current, () => setBefore(b => b + PAGE));
    const bottom = observe(bottomRef.current, () => setAfter(a => a + PAGE));
    return () => { top?.disconnect(); bottom?.disconnect(); };
  }, [groups, before, after]);

  const startIdx = Math.max(0, anchor - before);
  const endIdx = Math.min(groups.length, anchor + after);
  const visible = groups.slice(startIdx, endIdx);

  const handleDivChange = (event: SelectChangeEvent) => {
    setDivision(event.target.value);
  }

  const handleYearChange = (event: SelectChangeEvent) => {
    setYear(event.target.value);
  }

  const handleTeamChange = (event: SelectChangeEvent) => {
    setTeam(event.target.value);
  }

  return(
    <>
      <Box
        id="hero"
        sx={{ width: '100%' }}
      >
        <Container
          sx={{
            pt: { xs: 10, sm: 14 },
            pb: { xs: 8, sm: 12 },
          }}
        >
          <Box sx={{typography: 'h3', color: 'primary.main'}}>Schedule</Box>
          <Box sx={{ display: 'flex', flexDirection: 'row', position: 'sticky', top: 80, zIndex: 1, bgcolor: 'background.default', pb: 1 }}>
            <FormControl variant="standard" sx={{m: 1, minWidth: 80}}>
              <InputLabel id="year-label">Year</InputLabel>  
              <Select
                labelId="year-label"
                id="year-select"
                value={year}
                onChange={handleYearChange}
              >
                <MenuItem value="All">All</MenuItem>
                { grslData.years.map(y => 
                  <MenuItem key={y} value={y}>{y}</MenuItem>
                )}
              </Select>
            </FormControl> 
            <FormControl variant="standard" sx={{m: 1, minWidth: 80}}>
              <InputLabel id="div-label">Division</InputLabel>  
              <Select
                labelId="div-label"
                id="div-select"
                value={division}
                onChange={handleDivChange}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="a">A</MenuItem>
                <MenuItem value="b">B</MenuItem>
                <MenuItem value="c">C</MenuItem>
              </Select>
            </FormControl>
            <FormControl variant="standard" sx={{m: 1, minWidth: 80}}>
              <InputLabel id="team-label">Team</InputLabel>  
              <Select
                labelId="team-label"
                id="team-select"
                value={team}
                onChange={handleTeamChange}
              >
                <MenuItem value="">All</MenuItem>
                { Object.values(teamOptions).map(t => 
                  <MenuItem key={t._id} value={t._id}>{t.name}</MenuItem>
                )}
              </Select>
            </FormControl> 
          </Box>
          { groups.length == 0 ? <Box sx={{typography: 'h5', mt: 3}}>No games scheduled</Box> : null }
          { startIdx > 0 ? <div ref={topRef} style={{ height: 1 }} /> : null }
          { visible.map((group, i) => (
            <React.Fragment key={group.key}>
              <Box
                sx={{typography: 'h5', mt: 3, scrollMarginTop: 170}}
                id={group.key}
                ref={startIdx + i == anchor ? anchorRef : undefined}
              >
                {formatDate(group.date)}
              </Box>
              { group.items.map((item, j) => {
                if ((item as Game).homeTeam) {
                  const game = item as Game;
                  return (
                    <React.Fragment key={game._id}>
                      { j > 0 ? <Divider /> : null }
                      <GameLine game={game}></GameLine>
                    </React.Fragment>
                  );
                }
                const lining = item as FieldLining;
                return <LiningLine key={lining._id} lining={lining} />;
              })}
            </React.Fragment>
          ))}
          { endIdx < groups.length ? <div ref={bottomRef} style={{ height: 1 }} /> : null }
        </Container>
      </Box>
      <Footer />
    </>
  )
}