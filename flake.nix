{
  description = "Game website dev environment (Python + FastAPI backend)";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs =
    { nixpkgs, ... }:
    let
      system = "x86_64-linux";
      pkgs = nixpkgs.legacyPackages.${system};

      # Python with the backend's packages. Keep this list in sync with
      # requirements.txt, which is what the hosting service installs from.
      python = pkgs.python3.withPackages (ps: [
        ps.fastapi
        ps.fastapi-cli # provides the `fastapi dev` command
        ps.uvicorn
      ]);
    in
    {
      devShells.${system}.default = pkgs.mkShell {
        packages = [
          python
          pkgs.sqlite # command-line tool for looking inside the database later
        ];
      };
    };
}
