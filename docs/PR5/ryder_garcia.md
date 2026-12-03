Ryder Garcia 
PR5 - Indivudal Risk Assesment 
Risk RG-R01 Incorrect Unit Conversion 

CTC Statement - Given that the inherited Fire_Map risk calcualtor expects metric wind speed inputs, then there is concernt hat incorrect conversion of imperial inputs could produce incorrect wildfire risk percentages and require additional implementation and regression testing. 
Category : Technical 
Probability: 0.6
Impact : 2- Critical 
Cost : 3 days 
Exposure : 0.6 * 3 = 1.8 days 
Sourse: risk.js, Github issues #114 & #115 

Risk Mitigation, monitoring and Management (RMMM)
Owner : Ryder Garcia 
Response : Mititage 
Mitigation : Coordinate conversion function names and expetcted inputs with teamates before implementation. Review the GitHub project board regularly and keep changes isolated on individual branches. 
Monitoring: Monitor issue progress and pull requests. The trigger is a required dependency remaining incomplete by December 7 or a merge conflict blocking integration. 
Management: Notify the team, then prioritize the blocked dependacy coordinate reassignment if necessary and the resolve integration conflicts through reviewed pull requests . 
