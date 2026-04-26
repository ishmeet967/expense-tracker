##Expense Tracker
Problem - Why this app?
Users need a simple way to track expenses without complex interfaces or unnecessary features


##Goal - What i wanted to achieve 
Build a clean, fast and easy to use expense tracker with search, filter and real time updates


##Constraints - limitations i had
Kept UI simple to ensure fast usability and reduce cognitive load.
Focus on core functionality first


##Features -
Add/edit/delete expenses
Search by name
Filter by category
Sort by amount
Real time Stats
Input validation
User feedback messages


##Key Decisions - 
Used single source of truth - expenses array, So that all UI updates are driven from one place, reducing chances of inconsistency between data and UI.
Used derived functions - filter + sort. This avoids mutating original data
Separated render functions. This keeps UI predictable and maintainable


##Architecture - Simple Explanation
State →  Filter →  Sort →  Render →  UI
All data is always generated from state using render functions


##Challenges
Managing edit vs add flow was challenging because the same form needed to handle two different behaviors while keeping the UI and state consistent.
Keeping UI sync after every change

##Improvements
Add localStorage
Better UI styling
Category analytics
Convert to react for stability

##Result
Build a fully functionally expense tracker with a clean UX, validation and structured architecture.
