Feature: Flight Booking

  @smoke
  Scenario: Book one way flight successfully

    Given User opens flight booking application

    When User accepts cookies

    And User selects departure city "bangalore"

    And User selects arrival city "hyderabad"

    And User selects departure date

    And User adds one adult traveller

    And User searches available flights

    And User books first available flight

    And User enters primary passenger details

    And User enters secondary passenger details

    And User accepts booking terms

    Then User confirms booking
