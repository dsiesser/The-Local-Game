// Published men's hole pars and stroke indexes; verify against current physical scorecard.
const make=(par,stroke)=>par.map((p,i)=>({number:i+1,par:p,stroke:stroke[i]}));
export const courseHoles={
 indian:make([4,5,4,3,4,4,4,3,4,4,3,5,3,4,4,4,4,5],[4,18,10,14,2,12,16,6,8,3,17,11,9,1,7,5,15,13]),
 qualchan:make([4,4,5,3,5,4,3,4,4,4,3,4,4,3,4,5,4,5],[15,1,7,9,3,13,17,5,11,8,4,2,14,18,16,12,10,6]),
 downriver:make([5,3,4,4,4,3,5,3,4,4,4,3,5,5,4,3,4,4],[15,11,7,3,1,13,5,9,17,4,6,2,10,12,8,14,18,16]),
 esmeralda:make([4,3,5,4,4,4,4,3,4,4,4,3,4,4,5,4,3,4],[7,13,17,9,11,5,1,3,15,14,6,10,18,16,12,2,8,4]),
 "indio-lights":make([3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[14,17,4,1,13,7,5,10,9,18,12,6,2,11,16,8,3,15]),
 "terra-lago-north":make([4,4,4,3,5,5,3,4,4,5,4,4,3,4,3,4,5,4],[9,1,17,5,13,7,15,11,3,18,10,12,2,16,6,8,14,4]),
 "cimarron-boulder":make([4,4,5,4,3,5,4,4,3,4,4,3,5,3,4,4,3,5],[7,1,5,11,15,17,3,9,13,4,6,16,14,8,18,2,10,12]),
 "mission-hills-player":make([4,4,5,4,3,4,5,3,4,4,5,3,4,4,3,4,5,4],[13,9,1,5,15,11,7,17,3,12,4,16,14,6,18,2,8,10]),
 "classic-club":make([4,3,4,5,4,3,4,4,5,4,4,3,4,5,4,4,3,5],[15,17,7,5,9,13,3,11,1,4,6,16,12,8,14,10,18,2]),
 "trilogy-la-quinta":make([4,4,5,4,4,3,4,3,5,4,3,4,4,4,4,5,3,5],[13,5,15,1,3,17,7,9,11,6,18,16,2,10,4,12,14,8]),
 "heritage-palms":make([4,5,3,4,4,4,5,3,4,5,3,4,4,3,4,4,5,4],[13,11,17,1,3,7,9,15,5,18,12,2,14,10,8,16,6,4])
};
export const scorecardSources={indian:'https://zommagolf.com/courses/wa/indian-canyon-golf-course',qualchan:'https://18birdies.com/golf-courses/club/b0dba8c0-86ac-11e4-8c28-020000005b00/the-creek-at-qualchan',downriver:'https://18birdies.com/golf-courses/club/b0dc6c10-86ac-11e4-8c28-020000005b00/downriver-golf-course',esmeralda:'https://zommagolf.com/courses/wa/esmeralda-golf-course',"indio-lights":"https://www.hitthepin.com/courses/the-lights-at-indio-golf-course-indio-ca","terra-lago-north":"https://officialbadgolf.com/courses/ca/the-golf-club-at-terra-lago/","cimarron-boulder":"https://www.greenskeeper.org/southern_california/palm_springs/cimarron_golf_resort_palm_springs_cathedral_city/scorecard.cfm","mission-hills-player":"https://zommagolf.com/courses/ca/mission-hills-gary-player-course","classic-club":"https://www.golfify.io/courses/classic-club","trilogy-la-quinta":"https://www.golfcore.org/courses/trilogy-golf-club-at-la-quinta/","heritage-palms":"https://www.golfify.io/courses/heritage-palms-golf-club"};
