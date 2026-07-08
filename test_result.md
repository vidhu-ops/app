#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: |
  User reported two visual bugs:
  1. Add a new panoramic salon interior image as the hero/header background on EVERY page (Home, About, Services, Products & Academy, Open Your Own Nail Salon, Franchise, Contact) — replacing the existing hero background images.
  2. Fix the Home page hero mobile layout — the trophy emoji + title "Pune's Most Trusted Nail Salon" was overlapping the LOCA NAILS navbar logo and rendering awkwardly on mobile (font too large, trophy inline causing bad wrap).

frontend:
  - task: "New panoramic hero background on all 7 pages"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/pages/Home.jsx, /app/frontend/src/pages/About.jsx, /app/frontend/src/pages/Services.jsx, /app/frontend/src/pages/Products.jsx, /app/frontend/src/pages/OwnYourSalon.jsx, /app/frontend/src/pages/Franchise.jsx, /app/frontend/src/pages/Contact.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        -working: "NA"
        -agent: "main"
        -comment: "Replaced all page hero background URLs with the new panoramic salon interior image at https://customer-assets.emergentagent.com/job_290afd76-4547-4b60-92cf-98630d6b5e6d/artifacts/i4kd7qfw_IMG-20260709-WA0010.jpg. Home uses this with parallax; all other pages use it as a static hero background. Verify the image loads on every page, is centred, and the overlay is dark enough for text to remain readable."

  - task: "Home hero mobile layout fix"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/pages/Home.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        -working: false
        -agent: "user"
        -comment: "On mobile (390px width), the trophy emoji plus 'Pune's Most Trusted Nail Salon' title was overlapping the fixed navbar LOCA NAILS logo. Title was rendering in text-3xl on mobile with inline trophy emoji causing broken wrap over 3 lines."
        -working: "NA"
        -agent: "main"
        -comment: "Fix applied: (1) Trophy 🏆 emoji moved to a standalone block-level <p> above the <h1>. (2) H1 reduced from text-3xl to text-2xl on mobile (sm:text-3xl md:text-5xl lg:text-6xl). (3) Added pt-24 sm:pt-28 to hero content wrapper so text starts BELOW the fixed navbar. (4) Description paragraph reduced to text-xs on mobile with tighter margins. (5) Buttons reduced to text-xs px-5 py-2.5 on mobile so both fit vertically. (6) Hero overlay darkened from black/40 to black/60 for better contrast against the lighter panoramic image. Screenshot at 390px viewport shows the trophy, title, subtitle, description and CTA buttons all properly stacked with no navbar overlap."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 1
  run_ui: true

test_plan:
  current_focus:
    - "New panoramic hero background on all 7 pages"
    - "Home hero mobile layout fix"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
    -agent: "main"
    -message: |
      Frontend-only fix — no backend changes. Please verify on both DESKTOP (1440x900) and MOBILE (390x844 viewport):
      1. Visit every page: /, /about, /services, /products, /own-your-salon, /franchise, /contact
      2. Confirm each hero background loads the panoramic salon image (bright interior with arch mirrors, floral pillar, black wash basin, product shelves, mani/pedi tables).
      3. On mobile Home /: verify the trophy 🏆 sits on its OWN LINE above the title, the title 'Pune's Most Trusted Nail Salon' fits cleanly without overlapping the LOCA NAILS navbar logo, and both CTA buttons (KALYANI NAGAR 9145316111, MAGARPATTA 7030334411) are visible above the fold with Phone icons.
      4. Verify text remains readable (dark gradient overlay is applied).
      5. Confirm no console errors and no layout breakage on any page.
      No auth or forms to test — pure UI verification. No credentials needed.
